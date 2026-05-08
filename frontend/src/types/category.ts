export type CategoryType = {
  id: number;
  categoryName: string;
  slug: string;

  mainImage?: {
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
  };
};
