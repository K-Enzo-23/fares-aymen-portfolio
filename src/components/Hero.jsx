import { profile } from "../data/profile.js";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-hello">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="btn-row">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn ghost">Contact Me</a>
          </div>
        </div>
        <div className="hero-visual">
          {/* Replace the initials with your photo: <img src={photo} alt="Fares Ayman Abdallah" width="320" height="320" /> */}
          <div className="avatar" role="img" aria-label="Profile image placeholder"><span>FA</span></div>
          <pre className="terminal" aria-hidden="true">{`GET /api/v1/developer
200 OK
{
  "stack": ["Node.js", "Express", "MongoDB"],
  "auth": "JWT + RBAC",
  "payments": "Stripe"
}`}</pre>
        </div>
      </div>
    </section>
  );
}
