import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = { title: "Dauren Akhmetov: AI developer" };

export default function Page() {
  return <About lang="en" />;
}
