import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "To-do",
  description: "A simple list of things to do.",
};

export default function TodoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
