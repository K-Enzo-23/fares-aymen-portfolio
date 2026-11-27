import useReveal from "./useReveal.js";
export default function Section({ id, title, intro, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="section" aria-labelledby={`${id}-h`}>
      <div className="container reveal" ref={ref}>
        <header className="section-head">
          <h2 id={`${id}-h`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
