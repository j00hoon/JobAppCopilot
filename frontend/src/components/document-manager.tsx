"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getApiBaseUrl, parseApiError } from "@/lib/api";
import type { DocumentRecord } from "@/types/documents";

const acceptedFileTypes = [".pdf", ".docx"];

type DocumentManagerProps = {
  apiPath: string;
  listKey: string;
  emptyMessage: string;
  itemLabel: string;
  itemLabelPlural: string;
  uploadTitle: string;
  uploadDescription: string;
  listTitle: string;
  listDescription: string;
  uploadSuccessMessage: string;
  deleteSuccessMessage: string;
  displayNamePlaceholder: string;
  fileInputId: string;
};

function formatUploadDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getFileExtension(fileName: string) {
  const segments = fileName.split(".");
  if (segments.length < 2) {
    return "";
  }
  return `.${segments.at(-1)?.toLowerCase() ?? ""}`;
}

export function DocumentManager({
  apiPath,
  listKey,
  emptyMessage,
  itemLabel,
  itemLabelPlural,
  uploadTitle,
  uploadDescription,
  listTitle,
  listDescription,
  uploadSuccessMessage,
  deleteSuccessMessage,
  displayNamePlaceholder,
  fileInputId,
}: DocumentManagerProps) {
  const apiBaseUrl = useMemo(() => getApiBaseUrl(), []);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [displayName, setDisplayName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function loadDocuments() {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(`${apiBaseUrl}${apiPath}`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(await parseApiError(response));
      }

      const payload = (await response.json()) as Record<string, DocumentRecord[]>;
      setDocuments(payload[listKey] ?? []);
    } catch (error) {
      const message = error instanceof Error ? error.message : `Unable to load ${itemLabelPlural}.`;
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadDocuments();
  }, [apiBaseUrl]);

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const cleanedDisplayName = displayName.trim();
    if (!cleanedDisplayName) {
      setErrorMessage("Display name is required.");
      return;
    }

    if (!selectedFile) {
      setErrorMessage(`Please choose a ${itemLabel} file.`);
      return;
    }

    const extension = getFileExtension(selectedFile.name);
    if (!acceptedFileTypes.includes(extension)) {
      setErrorMessage("Only .pdf and .docx files are supported.");
      return;
    }

    const formData = new FormData();
    formData.append("display_name", cleanedDisplayName);
    formData.append("file", selectedFile);

    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiBaseUrl}${apiPath}`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await parseApiError(response));
      }

      setDisplayName("");
      setSelectedFile(null);
      const fileInput = document.getElementById(fileInputId) as HTMLInputElement | null;
      if (fileInput) {
        fileInput.value = "";
      }

      setSuccessMessage(uploadSuccessMessage);
      await loadDocuments();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(document: DocumentRecord) {
    const confirmed = window.confirm(
      `Delete "${document.display_name}"? This will permanently remove the stored original file.`,
    );

    if (!confirmed) {
      return;
    }

    setDeleteTargetId(document.id);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch(`${apiBaseUrl}${apiPath}/${document.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(await parseApiError(response));
      }

      setSuccessMessage(deleteSuccessMessage);
      await loadDocuments();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Delete failed.";
      setErrorMessage(message);
    } finally {
      setDeleteTargetId(null);
    }
  }

  return (
    <div className="space-y-8">
      <Card className="max-w-5xl">
        <CardHeader>
          <CardTitle>{uploadTitle}</CardTitle>
          <CardDescription>{uploadDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={handleUpload}>
            <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr_auto] lg:items-end">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Display name
                <Input
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder={displayNamePlaceholder}
                  disabled={isSubmitting}
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                {itemLabel.charAt(0).toUpperCase() + itemLabel.slice(1)} file
                <Input
                  id={fileInputId}
                  type="file"
                  accept=".pdf,.docx"
                  disabled={isSubmitting}
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    setSelectedFile(file);
                  }}
                />
              </label>
              <Button type="submit" className="h-[50px]" disabled={isSubmitting}>
                {isSubmitting ? "Uploading..." : uploadTitle}
              </Button>
            </div>
            <p className="text-sm text-slate-500">Supported file types: {acceptedFileTypes.join(", ")}.</p>
            {errorMessage ? <p className="text-sm font-medium text-red-600">{errorMessage}</p> : null}
            {successMessage ? <p className="text-sm font-medium text-emerald-700">{successMessage}</p> : null}
          </form>
        </CardContent>
      </Card>

      <Card className="max-w-5xl">
        <CardHeader>
          <CardTitle>{listTitle}</CardTitle>
          <CardDescription>{listDescription}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <p className="text-sm text-slate-500">Loading {itemLabelPlural}...</p>
          ) : documents.length === 0 ? (
            <p className="text-sm text-slate-500">{emptyMessage}</p>
          ) : (
            <div className="space-y-3">
              {documents.map((document) => (
                <div
                  key={document.id}
                  className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-5 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-950">{document.display_name}</h3>
                    <p className="text-sm text-slate-600">Original file: {document.original_filename}</p>
                    <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                      <span>Type {document.file_type}</span>
                      <span>Uploaded {formatUploadDate(document.upload_date)}</span>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    disabled={deleteTargetId === document.id}
                    onClick={() => void handleDelete(document)}
                  >
                    {deleteTargetId === document.id ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
