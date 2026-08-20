"use client";

import { DocumentManager } from "@/components/document-manager";

export function ResumeManager() {
  return (
    <DocumentManager
      apiPath="/api/resumes"
      listKey="resumes"
      emptyMessage="No resumes uploaded yet."
      itemLabel="resume"
      itemLabelPlural="resumes"
      uploadTitle="Upload Resume"
      uploadDescription="Store an immutable original resume file with a user-defined display name."
      listTitle="Uploaded Resumes"
      listDescription="Original files are stored locally and remain untouched after upload."
      uploadSuccessMessage="Resume uploaded successfully."
      deleteSuccessMessage="Resume deleted."
      displayNamePlaceholder="Example: Product Resume"
      fileInputId="resume-file"
    />
  );
}
