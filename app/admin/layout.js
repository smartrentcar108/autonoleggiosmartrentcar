// Il pannello si può installare sul telefono come app.
export const metadata = {
  manifest: "/admin.webmanifest",
  appleWebApp: { capable: true, title: "Smart Rent" },
  icons: { icon: "/app-192.png", apple: "/app-192.png" },
};

export default function AdminLayout({ children }) {
  return children;
}
