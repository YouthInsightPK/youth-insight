"use client";

import { useRef, useState } from "react";
import { Upload, X, FileText, Loader2, ExternalLink } from "lucide-react";
import { uploadMedia } from "@/app/admin/media-actions";

const IMAGE_RE = /\.(png|jpe?g|webp|gif|svg)(\?|$)/i;

export function MediaUpload({
  name,
  defaultValue,
  kind,
  folder,
  required,
  placeholder,
}: {
  name: string;
  defaultValue: string;
  kind: "image" | "file";
  folder: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [url, setUrl] = useState(defaultValue || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const accept =
    kind === "image"
      ? "image/*"
      : "image/*,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt";

  async function onFile(file: File) {
    setBusy(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.set("file", file);
      fd.set("folder", folder);
      const res = await uploadMedia(fd);
      if (res.ok) setUrl(res.url);
      else setError(res.error);
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const isImage = url !== "" && (kind === "image" || IMAGE_RE.test(url));

  return (
    <div className="space-y-2">
      {/* The value that gets submitted with the form. */}
      <input type="hidden" name={name} value={url} />

      <div className="flex items-start gap-3">
        {url ? (
          isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt="Preview"
              className="h-16 w-16 rounded-lg border border-brand-100 object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-500">
              <FileText className="h-7 w-7" />
            </div>
          )
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-brand-200 text-brand-300">
            <Upload className="h-6 w-6" />
          </div>
        )}

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="btn-outline px-3 py-1.5 text-sm"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" /> {url ? "Replace" : "Upload"}{" "}
                  {kind === "image" ? "image" : "file"}
                </>
              )}
            </button>
            {url && (
              <>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> View
                </a>
                <button
                  type="button"
                  onClick={() => setUrl("")}
                  className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                >
                  <X className="h-3.5 w-3.5" /> Remove
                </button>
              </>
            )}
          </div>

          {/* Also allow pasting / editing a URL directly. */}
          <input
            type="text"
            value={url}
            required={required && !url ? true : undefined}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={placeholder ?? "…or paste a URL / link"}
            className="input text-sm"
          />
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void onFile(f);
        }}
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
