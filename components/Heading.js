// Occhiello con le due barre rosse e titolo con le ultime parole in rosso.
export function Accent({ text, words = 2 }) {
  const parts = String(text).trim().split(/\s+/);
  if (parts.length <= words) return text;
  return <>{parts.slice(0, -words).join(" ")} <em>{parts.slice(-words).join(" ")}</em></>;
}

export default function Heading({ eyebrow, title, words, text }) {
  return (
    <header className="heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2><Accent text={title} words={words} /></h2>
      {text && <p>{text}</p>}
    </header>
  );
}
