import "./globals.css";

export const metadata = {
  title: "Lova Date",
  description: "Cute weekend invite",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
