import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = { title: "Dauren: AI developer (EN)" };

export default function Page() {
  return <About lang="en" />;
}
