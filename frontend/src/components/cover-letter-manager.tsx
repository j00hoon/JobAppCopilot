"use client";

import { DocumentManager } from "@/components/document-manager";

export function CoverLetterManager() {
  return (
    <DocumentManager
      apiPath="/api/cover-letters"
      listKey="cover_letters"
      emptyMessage="No cover letters uploaded yet."
      itemLabel="cover letter"
      itemLabelPlural="cover letters"
      uploadTitle="Upload Cover Letter"
      uploadDescription="Store an immutable original cover letter file with a user-defined display name."
      listTitle="Uploaded Cover Letters"
      listDescription="Original files are stored locally and remain untouched after upload."
      uploadSuccessMessage="Cover letter uploaded successfully."
      deleteSuccessMessage="Cover letter deleted."
      displayNamePlaceholder="Example: Product Cover Letter"
      fileInputId="cover-letter-file"
    />
  );
}
