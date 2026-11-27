import ExtLink from "./ExtLink.jsx";
import { profile as me } from "../data/profile.js";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div><strong>{me.name}</strong><p>{me.role}</p></div>
        <ul>
          <li><ExtLink href={me.github}>GitHub</ExtLink></li>
          <li><ExtLink href={me.linkedin}>LinkedIn</ExtLink></li>
          <li><a href={`mailto:${me.email}`}>Email</a></li>
        </ul>
        <small>© {new Date().getFullYear()} {me.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
