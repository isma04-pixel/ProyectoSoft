export type ProductType = {
  id: number;
  documentId: string;
  productName: string;
  slug: string;
  description: string;
  active?: boolean;
  price?: number;
  isFeatured?: boolean;

  // 👇 ESTE ES EL FIX
  images?: {
    id: number;
    url: string;
    alternativeText?: string;
    caption?: string;
    formats?: any;
    ext?: string;
    mime?: string;
    name?: string;
    size?: number;
    width?: number;
    height?: number;
  }[];

  category?: {
    data: {
      id: number;
      attributes: {
        slug: string;
        categoryName: string;
      };
    } | null;
  };
};
