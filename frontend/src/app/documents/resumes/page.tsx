import { PageIntro } from "@/components/page-intro";
import { ResumeManager } from "@/components/resume-manager";

export default function ResumesPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="Documents"
        title="Resumes"
        description="Upload and manage original resume files locally without modifying the source documents."
      />
      <ResumeManager />
    </div>
  );
}
