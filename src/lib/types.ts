export type BlockType = "kv" | "product_card" | "footer";

export type ProjectStatus = "draft" | "ready" | "sent";

export interface EdmProject {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl?: string;
}

export interface EdmAsset {
  id: string;
  projectId: string;
  type: BlockType;
  imageUrl: string;
  width: number;
  height: number;
  sortOrder: number;
  linkUrl?: string;
}

export interface ProductCard {
  id: string;
  projectId: string;
  productName: string;
  productDescription: string;
  price: string;
  productImageUrl: string;
  generatedImageUrl?: string;
  sortOrder: number;
  linkUrl?: string;
}

export interface EdmVersion {
  id: string;
  projectId: string;
  versionNumber: number;
  masterImageUrl: string;
  htmlContent: string;
  createdAt: string;
  note?: string;
}

export interface TestSend {
  id: string;
  projectId: string;
  versionId: string;
  recipientEmail: string;
  sentAt: string;
  status: "sent" | "failed";
  subject: string;
}

export interface EdmBlock {
  id: string;
  type: BlockType;
  imageUrl: string;
  linkUrl: string;
  sortOrder: number;
  productCard?: ProductCard;
}
