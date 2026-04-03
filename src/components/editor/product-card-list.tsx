"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useEdmStore } from "@/lib/store/edm-store";
import { ProductCardItem } from "./product-card-item";
import { ProductCardForm } from "./product-card-form";
import type { ProductCard } from "@/lib/types";

export function ProductCardList() {
  const blocks = useEdmStore((s) => s.productCardBlocks);
  const addProductCard = useEdmStore((s) => s.addProductCard);
  const updateProductCard = useEdmStore((s) => s.updateProductCard);
  const removeProductCard = useEdmStore((s) => s.removeProductCard);
  const reorderProductCards = useEdmStore((s) => s.reorderProductCards);
  const setBlockLink = useEdmStore((s) => s.setBlockLink);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderProductCards(active.id as string, over.id as string);
    }
  }

  function handleAdd(data: {
    productName: string;
    productDescription: string;
    price: string;
    productImageUrl: string;
  }) {
    const card: ProductCard = {
      id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      projectId: "",
      productName: data.productName,
      productDescription: data.productDescription,
      price: data.price,
      productImageUrl: data.productImageUrl,
      sortOrder: blocks.length,
    };
    // Use product image as the card image for now (will be replaced by generated image later)
    addProductCard(card, data.productImageUrl || `https://placehold.co/600x300/e2e8f0/64748b?text=${encodeURIComponent(data.productName)}`);
  }

  function handleUpdate(
    id: string,
    data: { productName: string; productDescription: string; price: string; productImageUrl: string }
  ) {
    updateProductCard(id, data);
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        產品卡片
      </h3>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((b) => b.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {blocks.map((block) => (
              <ProductCardItem
                key={block.id}
                block={block}
                onUpdate={handleUpdate}
                onRemove={removeProductCard}
                onLinkChange={setBlockLink}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <ProductCardForm onSubmit={handleAdd} />
    </div>
  );
}
