"use client";

import { useEdmStore } from "@/lib/store/edm-store";
import { ImageUploadZone } from "@/components/shared/image-upload-zone";
import { LinkEditor } from "./link-editor";

export function KvUpload() {
  const kvBlock = useEdmStore((s) => s.kvBlock);
  const setKv = useEdmStore((s) => s.setKv);
  const removeKv = useEdmStore((s) => s.removeKv);
  const setBlockLink = useEdmStore((s) => s.setBlockLink);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        主視覺 (KV)
      </h3>
      <ImageUploadZone
        label="上傳主視覺圖片"
        currentImageUrl={kvBlock?.imageUrl}
        onUpload={(_file, url) => setKv(url)}
        onRemove={removeKv}
      />
      {kvBlock && (
        <LinkEditor
          value={kvBlock.linkUrl}
          onChange={(url) => setBlockLink(kvBlock.id, url)}
        />
      )}
    </div>
  );
}
