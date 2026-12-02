// A differenza del layout, il template si ricrea a ogni cambio pagina: l'animazione riparte.
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
