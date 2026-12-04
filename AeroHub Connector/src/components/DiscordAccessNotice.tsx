import ExternalLink from "./ExternalLink";
import { LINKS } from "../config/links";
import { useI18n } from "../i18n/I18nProvider";

// Linha "Liga o Infinite Flight" com o botão "Ligar" (abre a ligação do Infinite Flight no site da AeroHub Radar).
// O AeroHub Connector é grátis; para o voo aparecer no Discord só é preciso ter o Infinite Flight ligado.
// Aparece onde há opções do Discord e a conta ainda não tem o Infinite Flight ligado.
export default function DiscordAccessNotice({ text }: { text?: string }) {
  const { t } = useI18n();
  const l = t.app.discordAccess;
  return (
    <div className="settings-row discord-access-notice">
      <div className="settings-row__text">
        <p className="settings-row__title">{l.title}</p>
        <p className="settings-row__description">{text ?? l.text}</p>
      </div>
      <ExternalLink className="btn btn-primary discord-access-notice__button" href={LINKS.linkInfiniteFlight}>
        {l.button}
      </ExternalLink>
    </div>
  );
}
