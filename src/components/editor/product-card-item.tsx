"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import type { EdmBlock } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { LinkEditor } from "./link-editor";
import { ProductCardForm } from "./product-card-form";

interface ProductCardItemProps {
  block: EdmBlock;
  onUpdate: (id: string, data: { productName: string; productDescription: string; price: string; productImageUrl: string }) => void;
  onRemove: (id: string) => void;
  onLinkChange: (id: string, url: string) => void;
}

export function ProductCardItem({ block, onUpdate, onRemove, onLinkChange }: ProductCardItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const card = block.productCard;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex flex-col gap-2 rounded-lg border bg-card p-3 ${isDragging ? "opacity-50 shadow-lg" : ""}`}
    >
      <div className="flex items-center gap-3">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing touch-none text-muted-foreground hover:text-foreground"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="h-12 w-12 rounded bg-muted flex items-center justify-center overflow-hidden shrink-0">
          {card?.productImageUrl ? (
            <img src={card.productImageUrl} alt={card.productName} className="h-full w-full object-cover" />
          ) : (
            <ImageIcon className="h-5 w-5 text-muted-foreground/40" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{card?.productName || "未命名"}</p>
          <p className="text-xs text-muted-foreground">{card?.price}</p>
        </div>

        <div className="flex items-center gap-1">
          <ProductCardForm
            title="編輯產品卡"
            initialData={card ? {
              productName: card.productName,
              productDescription: card.productDescription,
              price: card.price,
              productImageUrl: card.productImageUrl,
            } : undefined}
            onSubmit={(data) => onUpdate(block.id, data)}
            trigger={
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Pencil className="h-3.5 w-3.5" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive"
            onClick={() => onRemove(block.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <LinkEditor
        value={block.linkUrl}
        onChange={(url) => onLinkChange(block.id, url)}
      />
    </div>
  );
}
