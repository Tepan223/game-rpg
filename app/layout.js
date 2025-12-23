import "./globals.css";

export const metadata = {
  title: "Game",
  description: "Game",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >{children}</body>
    </html>
  );
}
