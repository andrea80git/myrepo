import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "testapp",
  description: "A small first web app.",
};

export default function TestAppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
