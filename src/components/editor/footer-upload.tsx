"use client";

import { useEdmStore } from "@/lib/store/edm-store";
import { ImageUploadZone } from "@/components/shared/image-upload-zone";
import { LinkEditor } from "./link-editor";

export function FooterUpload() {
  const footerBlock = useEdmStore((s) => s.footerBlock);
  const setFooter = useEdmStore((s) => s.setFooter);
  const removeFooter = useEdmStore((s) => s.removeFooter);
  const setBlockLink = useEdmStore((s) => s.setBlockLink);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        頁尾 (Footer)
      </h3>
      <ImageUploadZone
        label="上傳頁尾圖片"
        currentImageUrl={footerBlock?.imageUrl}
        onUpload={(_file, url) => setFooter(url)}
        onRemove={removeFooter}
      />
      {footerBlock && (
        <LinkEditor
          value={footerBlock.linkUrl}
          onChange={(url) => setBlockLink(footerBlock.id, url)}
        />
      )}
    </div>
  );
}
