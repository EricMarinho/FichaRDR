import { Card, CardHeader } from "@/components/ui/Card";
import { Input, Field } from "@/components/ui/Input";
import type { FichaState } from "@/types/ficha";
import { useTranslation } from "@/i18n/context";

export function DadosPessoais({
  dados,
  onChange,
}: {
  dados: FichaState["dados"];
  onChange: (k: keyof FichaState["dados"], v: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader title={t("section.personal.title")} subtitle={t("section.personal.subtitle")} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={t("field.player")}>
          <Input value={dados.nomeJogador} onChange={(e) => onChange("nomeJogador", e.target.value)} placeholder={t("field.playerPlaceholder")} />
        </Field>
        <Field label={t("field.character")}>
          <Input value={dados.nomePersonagem} onChange={(e) => onChange("nomePersonagem", e.target.value)} placeholder={t("field.characterPlaceholder")} />
        </Field>
        <Field label={t("field.age")}>
          <Input value={dados.idade} onChange={(e) => onChange("idade", e.target.value)} placeholder={t("field.agePlaceholder")} />
        </Field>
        <Field label={t("field.classLevel")}>
          <Input value={dados.profissao} onChange={(e) => onChange("profissao", e.target.value)} placeholder={t("field.classPlaceholder")} />
        </Field>
        <Field label={t("field.alignment")}>
          <Input value={dados.genero} onChange={(e) => onChange("genero", e.target.value)} placeholder={t("field.alignmentPlaceholder")} />
        </Field>
        <Field label={t("field.background")}>
          <Input value={dados.origem} onChange={(e) => onChange("origem", e.target.value)} placeholder={t("field.backgroundPlaceholder")} />
        </Field>
      </div>
    </Card>
  );
}
