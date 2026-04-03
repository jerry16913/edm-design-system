"use client";

import { useEdmStore } from "@/lib/store/edm-store";
import { Image as ImageIcon, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const blockTypeLabels: Record<string, string> = {
  kv: "主視覺",
  product_card: "產品卡",
  footer: "頁尾",
};

export function PreviewPanel() {
  const getAllBlocksOrdered = useEdmStore((s) => s.getAllBlocksOrdered);
  const blocks = getAllBlocksOrdered();

  if (blocks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="rounded-full bg-muted p-4 mb-4">
          <Eye className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-sm font-semibold mb-1">預覽</h3>
        <p className="text-xs text-muted-foreground max-w-48">
          上傳主視覺圖片或新增產品卡即可預覽
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          預覽
        </h3>
        <div className="mx-auto max-w-[600px] bg-white rounded-lg overflow-hidden shadow-sm border">
          {blocks.map((block) => (
            <div key={block.id} className="group relative">
              {block.imageUrl ? (
                <img
                  src={block.imageUrl}
                  alt={blockTypeLabels[block.type]}
                  className="w-full h-auto block"
                />
              ) : (
                <div className="aspect-[2/1] bg-muted flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
                </div>
              )}
              <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge variant="secondary" className="text-[10px]">
                  {blockTypeLabels[block.type]}
                  {block.productCard ? `: ${block.productCard.productName}` : ""}
                </Badge>
              </div>
              {block.linkUrl && (
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Badge variant="outline" className="text-[10px] bg-background/80">
                    {block.linkUrl}
                  </Badge>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
