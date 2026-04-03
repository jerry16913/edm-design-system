import type { EdmProject, ProductCard, EdmVersion, TestSend } from "./types";

export const mockProjects: EdmProject[] = [
  {
    id: "proj-1",
    name: "2024 春季促銷",
    description: "春季新品促銷 EDM",
    status: "ready",
    createdAt: "2024-03-15T08:00:00Z",
    updatedAt: "2024-03-20T14:30:00Z",
    thumbnailUrl: "https://placehold.co/600x800/e2e8f0/64748b?text=Spring+Sale",
  },
  {
    id: "proj-2",
    name: "三月新品上市",
    description: "三月新品發表 EDM",
    status: "draft",
    createdAt: "2024-03-18T10:00:00Z",
    updatedAt: "2024-03-18T10:00:00Z",
  },
  {
    id: "proj-3",
    name: "會員專屬優惠",
    description: "VIP 會員限定折扣 EDM",
    status: "sent",
    createdAt: "2024-03-01T09:00:00Z",
    updatedAt: "2024-03-10T16:00:00Z",
    thumbnailUrl: "https://placehold.co/600x800/fef3c7/92400e?text=VIP+Offer",
  },
  {
    id: "proj-4",
    name: "復活節活動",
    description: "復活節假期特別優惠",
    status: "draft",
    createdAt: "2024-03-22T11:00:00Z",
    updatedAt: "2024-03-22T11:00:00Z",
  },
];

export const mockProductCards: ProductCard[] = [
  {
    id: "card-1",
    projectId: "proj-1",
    productName: "經典白色 T 恤",
    productDescription: "精梳棉材質，舒適合身",
    price: "NT$890",
    productImageUrl: "https://placehold.co/400x400/f1f5f9/475569?text=T-Shirt",
    generatedImageUrl: "https://placehold.co/600x300/f1f5f9/475569?text=Card+1",
    sortOrder: 0,
    linkUrl: "https://example.com/product/1",
  },
  {
    id: "card-2",
    projectId: "proj-1",
    productName: "丹寧外套",
    productDescription: "復古水洗，寬鬆版型",
    price: "NT$2,490",
    productImageUrl: "https://placehold.co/400x400/e0e7ff/3730a3?text=Jacket",
    generatedImageUrl: "https://placehold.co/600x300/e0e7ff/3730a3?text=Card+2",
    sortOrder: 1,
    linkUrl: "https://example.com/product/2",
  },
  {
    id: "card-3",
    projectId: "proj-1",
    productName: "帆布休閒鞋",
    productDescription: "輕量設計，全日舒適",
    price: "NT$1,690",
    productImageUrl: "https://placehold.co/400x400/fce7f3/9d174d?text=Sneakers",
    generatedImageUrl: "https://placehold.co/600x300/fce7f3/9d174d?text=Card+3",
    sortOrder: 2,
    linkUrl: "https://example.com/product/3",
  },
];

export const mockVersions: EdmVersion[] = [
  {
    id: "ver-1",
    projectId: "proj-1",
    versionNumber: 1,
    masterImageUrl: "https://placehold.co/600x1200/e2e8f0/64748b?text=V1",
    htmlContent: "<html>...</html>",
    createdAt: "2024-03-18T12:00:00Z",
    note: "初始版本",
  },
  {
    id: "ver-2",
    projectId: "proj-1",
    versionNumber: 2,
    masterImageUrl: "https://placehold.co/600x1200/e2e8f0/64748b?text=V2",
    htmlContent: "<html>...</html>",
    createdAt: "2024-03-20T14:30:00Z",
    note: "更新產品卡片",
  },
];

export const mockTestSends: TestSend[] = [
  {
    id: "send-1",
    projectId: "proj-1",
    versionId: "ver-2",
    recipientEmail: "test@example.com",
    sentAt: "2024-03-20T15:00:00Z",
    status: "sent",
    subject: "春季促銷預覽",
  },
  {
    id: "send-2",
    projectId: "proj-1",
    versionId: "ver-2",
    recipientEmail: "marketing@example.com",
    sentAt: "2024-03-20T15:05:00Z",
    status: "sent",
    subject: "春季促銷預覽",
  },
  {
    id: "send-3",
    projectId: "proj-1",
    versionId: "ver-1",
    recipientEmail: "boss@example.com",
    sentAt: "2024-03-18T12:30:00Z",
    status: "failed",
    subject: "春季促銷草稿",
  },
];

// Simulated API with delay
function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export const mockApi = {
  getProjects: () => delay([...mockProjects]),
  getProject: (id: string) =>
    delay(mockProjects.find((p) => p.id === id) || null),
  getProductCards: (projectId: string) =>
    delay(mockProductCards.filter((c) => c.projectId === projectId)),
  getVersions: (projectId: string) =>
    delay(mockVersions.filter((v) => v.projectId === projectId)),
  getTestSends: (projectId: string) =>
    delay(mockTestSends.filter((s) => s.projectId === projectId)),
};
