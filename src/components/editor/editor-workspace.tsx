"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { KvUpload } from "./kv-upload";
import { ProductCardList } from "./product-card-list";
import { FooterUpload } from "./footer-upload";
import { Separator } from "@/components/ui/separator";

export function EditorWorkspace() {
  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-6">
        <KvUpload />
        <Separator />
        <ProductCardList />
        <Separator />
        <FooterUpload />
      </div>
    </ScrollArea>
  );
}
