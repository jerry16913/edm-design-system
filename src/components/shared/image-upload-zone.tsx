"use client";

import { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadZoneProps {
  label: string;
  currentImageUrl?: string;
  onUpload: (file: File, previewUrl: string) => void;
  onRemove?: () => void;
  accept?: string[];
  maxSizeMb?: number;
  className?: string;
}

export function ImageUploadZone({
  label,
  currentImageUrl,
  onUpload,
  onRemove,
  accept = ["image/jpeg", "image/png", "image/webp"],
  maxSizeMb = 5,
  className,
}: ImageUploadZoneProps) {
  const [preview, setPreview] = useState<string | null>(currentImageUrl || null);

  useEffect(() => {
    setPreview(currentImageUrl || null);
  }, [currentImageUrl]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onUpload(file, url);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
    maxSize: maxSizeMb * 1024 * 1024,
    multiple: false,
  });

  function handleRemove(e: React.MouseEvent) {
    e.stopPropagation();
    if (preview && preview.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
    onRemove?.();
  }

  if (preview) {
    return (
      <div className={cn("relative group rounded-lg overflow-hidden border", className)}>
        <img src={preview} alt={label} className="w-full h-auto" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <div {...getRootProps()}>
            <input {...getInputProps()} />
            <Button size="sm" variant="secondary">
              <RefreshCw className="mr-1 h-3 w-3" />
              替換
            </Button>
          </div>
          {onRemove && (
            <Button size="sm" variant="destructive" onClick={handleRemove}>
              <X className="mr-1 h-3 w-3" />
              移除
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
        isDragActive
          ? "border-primary bg-primary/5"
          : "border-muted-foreground/25 hover:border-primary/50",
        className
      )}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground mt-1">
        拖放或點擊上傳（最大 {maxSizeMb}MB）
      </p>
    </div>
  );
}
