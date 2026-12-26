import { SOCIALS } from "../lib/socials";

function SocialLinks({ className = "" }) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      {SOCIALS.map((social) => (
        <li key={social.name}>
          <a href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.name} Ricky Nugraha`}>
            {social.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
