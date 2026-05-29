import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "SkillsNavigator",
  description: "Skills, vlootschouw en matching voor Nederlandse organisaties.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
