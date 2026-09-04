import { useCallback, useEffect, useRef, useState } from "react";
import type { FichaState } from "@/types/ficha";
import { createDefaultFicha, loadFicha, saveFicha, savePartialFicha } from "@/firebase/fichaService";
import { mapFirebaseError, type FirebaseErrorCode } from "@/lib/firebaseErrors";
import type { Language } from "@/i18n/dictionary";

export function useFicha(userId: string | null, lang: Language = "en") {
  const [ficha, setFicha] = useState<FichaState>(() => createDefaultFicha());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<FirebaseErrorCode | null>(null);

  const pendingSave = useRef<FichaState | null>(null);
  const saveTimeout = useRef<number | null>(null);
  const initialLoadDone = useRef(false);

  // load
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setFicha(createDefaultFicha());
      setError(null);
      setErrorCode(null);
      initialLoadDone.current = false;
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    setErrorCode(null);
    loadFicha(userId)
      .then((data) => {
        if (!cancelled) {
          setFicha(data);
          initialLoadDone.current = true;
          setError(null);
          setErrorCode(null);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          // loadFicha already tried local fallback; if still throws, use default and show friendly message
          const mapped = mapFirebaseError(e, lang);
          setError(mapped.message);
          setErrorCode(mapped.code);
          // ensure we have at least default ficha with local fallback
          setFicha((prev) => prev);
          initialLoadDone.current = true;
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  // update error message when lang changes and there's an error code
  useEffect(() => {
    if (errorCode) {
      // re-map to new language without needing new fetch; map a synthetic error by code
      const synthetic = { code: errorCode } as unknown as Error;
      // mapFirebaseError expects code string, so construct
      const codeMap: Record<FirebaseErrorCode, string> = {
        "permission-denied": "permission-denied",
        unavailable: "unavailable",
        network: "network",
        unknown: "unknown",
      };
      const mapped = mapFirebaseError({ code: codeMap[errorCode] }, lang);
      setError(mapped.message);
    }
  }, [lang, errorCode]);

  const scheduleSave = useCallback(
    (next: FichaState) => {
      if (!userId || !initialLoadDone.current) return;
      pendingSave.current = next;
      if (saveTimeout.current) window.clearTimeout(saveTimeout.current);
      saveTimeout.current = window.setTimeout(async () => {
        const toSave = pendingSave.current;
        if (!toSave || !userId) return;
        setSaving(true);
        try {
          await saveFicha(userId, toSave);
          setError(null);
          setErrorCode(null);
        } catch (e) {
          const mapped = mapFirebaseError(e, lang);
          setError(mapped.message);
          setErrorCode(mapped.code);
        } finally {
          setSaving(false);
        }
      }, 700);
    },
    [userId, lang]
  );

  const updateFicha = useCallback(
    (updater: (prev: FichaState) => FichaState) => {
      setFicha((prev) => {
        const next = updater(prev);
        scheduleSave(next);
        return next;
      });
    },
    [scheduleSave]
  );

  const updateField = useCallback(
    <K extends keyof FichaState>(key: K, value: FichaState[K]) => {
      updateFicha((prev) => ({ ...prev, [key]: value }));
    },
    [updateFicha]
  );

  const savePartial = useCallback(
    async (partial: Partial<FichaState>) => {
      if (!userId) return;
      setSaving(true);
      try {
        await savePartialFicha(userId, partial);
        setFicha((prev) => ({ ...prev, ...partial }));
        setError(null);
        setErrorCode(null);
      } catch (e) {
        const mapped = mapFirebaseError(e, lang);
        setError(mapped.message);
        setErrorCode(mapped.code);
      } finally {
        setSaving(false);
      }
    },
    [userId, lang]
  );

  const clearError = useCallback(() => {
    setError(null);
    setErrorCode(null);
  }, []);

  useEffect(() => {
    return () => {
      if (saveTimeout.current) window.clearTimeout(saveTimeout.current);
    };
  }, []);

  return { ficha, setFicha: updateFicha, updateField, savePartial, loading, saving, error, errorCode, clearError, rawSetFicha: setFicha };
}
