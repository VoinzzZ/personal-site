import { getPostListsByLang } from "@/lib/blog";
import JournalsPageContent from "@/components/journals/JournalsPageContent";

export const metadata = { title: "Journals" };

export default function JournalsPage() {
  return <JournalsPageContent postsByLang={getPostListsByLang()} />;
}
