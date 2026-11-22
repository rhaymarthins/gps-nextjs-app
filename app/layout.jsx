import "./globals.css";

export const metadata = {
  title: "Coletor Geodésico GPS",
  description: "Coletor GPS - Aula 04.1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
