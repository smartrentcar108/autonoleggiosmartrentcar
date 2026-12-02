// Logo dell'attività (public/logo.webp); dall'area riservata se ne può caricare un altro.
export default function Brand({ settings }) {
  const alt = `${settings.name} ${settings.tagline}`;
  return settings.logoId
    ? <img className="logo" src={`/media/${settings.logoId}`} alt={alt} />
    : <img className="logo" src="/logo.webp" width={552} height={270} alt={alt} />;
}
