import { CoverLetterManager } from "@/components/cover-letter-manager";
import { PageIntro } from "@/components/page-intro";

export default function CoverLettersPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="Documents"
        title="Cover Letters"
        description="Upload and manage original cover letter files locally without modifying the source documents."
      />
      <CoverLetterManager />
    </div>
  );
}
