"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadZone } from "@/components/shared/image-upload-zone";
import { Plus } from "lucide-react";

interface ProductCardFormData {
  productName: string;
  productDescription: string;
  price: string;
  productImageUrl: string;
}

interface ProductCardFormProps {
  onSubmit: (data: ProductCardFormData) => void;
  trigger?: React.ReactElement;
  initialData?: Partial<ProductCardFormData>;
  title?: string;
}

export function ProductCardForm({
  onSubmit,
  trigger,
  initialData,
  title = "新增產品卡",
}: ProductCardFormProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(initialData?.productName || "");
  const [description, setDescription] = useState(initialData?.productDescription || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [imageUrl, setImageUrl] = useState(initialData?.productImageUrl || "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      productName: name.trim(),
      productDescription: description.trim(),
      price: price.trim(),
      productImageUrl: imageUrl,
    });
    resetForm();
    setOpen(false);
  }

  function resetForm() {
    if (!initialData) {
      setName("");
      setDescription("");
      setPrice("");
      setImageUrl("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={trigger || (
          <Button variant="outline" size="sm" className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            新增產品卡
          </Button>
        )}
      />
      <DialogContent className="max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <ImageUploadZone
              label="產品圖片"
              currentImageUrl={imageUrl}
              onUpload={(_file, url) => setImageUrl(url)}
              onRemove={() => setImageUrl("")}
              className="max-h-48"
            />
            <div className="grid gap-2">
              <Label htmlFor="productName">產品名稱</Label>
              <Input
                id="productName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例：經典白色 T 恤"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="productDescription">產品描述</Label>
              <Textarea
                id="productDescription"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="簡要產品說明"
                rows={2}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="productPrice">價格</Label>
              <Input
                id="productPrice"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="例：NT$890"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              {initialData ? "更新" : "新增"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
