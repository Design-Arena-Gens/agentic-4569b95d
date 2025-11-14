import "./globals.css";

export const metadata = {
  title: "A.S Computer-Tech ? Brand",
  description: "Professional logo and brand assets for A.S Computer-Tech",
  metadataBase: new URL("https://agentic-4569b95d.vercel.app"),
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
