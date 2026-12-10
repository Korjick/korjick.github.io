import type { Metadata } from "next";
import { ResumeView } from "../resume-view";

const title = "Bulat Fakhrutdinov — AI / LLM Engineer";
const description = "Experience, selected work and a printable AI / LLM Engineer résumé.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/ai/" },
  openGraph: { title, description, url: "/ai/" },
  twitter: { title, description },
};

export default function AiResume() {
  return <ResumeView profileId="ai" />;
}
