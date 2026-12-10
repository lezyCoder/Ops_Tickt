import type { Metadata } from "next";
import "./globals.css";
import { Theme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
// import {  butterTheme} from '@astryxdesign/theme-butter';
// import { chocolateTheme } from '@astryxdesign/theme-chocolate';
// npm install @astryxdesign/theme-butter


export const metadata: Metadata = {
  title: "OpsDesk | Operations workspace",
  description: "Internal support and ticket management workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col"> <Theme theme={neutralTheme} mode="light">{children}</Theme></body>
    </html>
  );
}
