import { Card, CardHeader } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Input";
import { useTranslation } from "@/i18n/context";

export function Notas({ notas, onChange }: { notas: string; onChange: (v: string) => void }) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.notes.title")} subtitle={t("section.notes.subtitle")} />
      <Textarea
        value={notas}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("placeholder.notes")}
        rows={10}
        className="min-h-[180px] leading-relaxed"
        aria-label={t("section.notes.title")}
      />
      <p className="text-[11px] text-zinc-500 mt-2">{notas.length} {t("field.charCount")}</p>
    </Card>
  );
}
