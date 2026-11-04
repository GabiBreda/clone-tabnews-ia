import "./globals.css";

export const metadata = {
  title: "Gabriel Breda",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
