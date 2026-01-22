import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className="
          bg-[var(--color-bg)]
          text-[var(--color-text-main)]
          font-[var(--font-base)]
          leading-[var(--leading-normal)]
        "
      >
        {children}
      </body>
    </html>
  );
}
