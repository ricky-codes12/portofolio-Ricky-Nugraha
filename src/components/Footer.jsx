import { getTranslations } from "../i18n";
import SocialLinks from "./SocialLinks";

function Footer({ language }) {
  const { footer } = getTranslations(language);

  return (
    <footer className="footer">
      <small>{footer.bottom.replace("(c)", "©")}</small>
      <SocialLinks />
    </footer>
  );
}

export default Footer;
