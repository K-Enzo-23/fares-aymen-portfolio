import Section from "./Section.jsx";
import ExtLink from "./ExtLink.jsx";
import { profile as me } from "../data/profile.js";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons.jsx";
export default function Contact() {
  const items = [
    { icon: <MailIcon />, label: "Email", text: me.email, href: `mailto:${me.email}` },
    { icon: <PhoneIcon />, label: "Phone", text: me.phone, href: `tel:${me.phone}` },
    { icon: <LinkedinIcon />, label: "LinkedIn", text: "fares-ayman1", href: me.linkedin, ext: true },
    { icon: <GithubIcon />, label: "GitHub", text: "fares-ayman100", href: me.github, ext: true },
  ];
  return (
    <Section id="contact" title="Contact" intro="Open to backend internships, junior Node.js roles, and freelance work.">
      <ul className="contact-grid">
        {items.map((i) => {
          const body = (<><span className="ci">{i.icon}</span><span className="ct"><small>{i.label}</small><span>{i.text}</span></span></>);
          return (
            <li key={i.label}>
              {i.ext ? <ExtLink href={i.href} className="card contact-link">{body}</ExtLink> : <a href={i.href} className="card contact-link">{body}</a>}
            </li>
          );
        })}
      </ul>
      <p className="loc"><PinIcon /> {me.location}</p>
    </Section>
  );
}
