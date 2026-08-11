import "./globals.css";

export const metadata = {
  title: "Hello Freshers 👋 — Anonymous Q&A Wall",
  description: "Post anonymous questions and see them appear live on the wall.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
