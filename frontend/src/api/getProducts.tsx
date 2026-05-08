import { useEffect, useState } from "react";
import { CategoryType } from "@/types/category";

export function useGetCategories() {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL;
  const url = `${backend}/api/categories?populate=*`;

  const [result, setResult] = useState<CategoryType[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        console.log("🔍 Fetching from:", url);
        console.log("🔍 Backend URL:", backend);
        
        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const json = await res.json();
        
        console.log("📦 Raw API Response:", json);
        console.log("📦 Type of json:", typeof json);
        console.log("📦 json.data:", json.data);
        
        // ✅ Determina si la respuesta es de Strapi v3 o v4
        let dataArray = [];
        
        if (Array.isArray(json)) {
          // Strapi v3 o respuesta directa
          dataArray = json;
          console.log("📌 Detected format: Direct array");
        } else if (json.data && Array.isArray(json.data)) {
          // Strapi v4
          dataArray = json.data;
          console.log("📌 Detected format: Strapi v4 (json.data)");
        } else {
          console.error("❌ Unknown response format:", json);
          throw new Error("Invalid API response format");
        }
        
        console.log("📦 Data array to process:", dataArray);

        const categories = dataArray.map((item: any, index: number) => {
          console.log(`\n📋 Processing item ${index}:`, item);
          
          // ✅ Maneja tanto Strapi v3 como v4
          const attr = item.attributes || item;
          
          if (!attr) {
            console.error(`⚠️ Item ${index} has no attributes:`, item);
            return null;
          }
          
          console.log(`  - categoryName:`, attr.categoryName);
          console.log(`  - slug:`, attr.slug);
          console.log(`  - mainImage:`, attr.mainImage);
          
          // ✅ Construye la URL de la imagen con múltiples formatos
          let imageUrl = null;
          
          if (attr.mainImage?.data?.attributes?.url) {
            // Strapi v4 format
            imageUrl = attr.mainImage.data.attributes.url;
          } else if (attr.mainImage?.url) {
            // Strapi v3 format o formato simplificado
            imageUrl = attr.mainImage.url;
          }
          
          const fullImageUrl = imageUrl
            ? imageUrl.startsWith("http")
              ? imageUrl
              : `${backend}${imageUrl}`
            : null;

          console.log(`  - Image URL: ${imageUrl} → ${fullImageUrl}`);

          return {
            id: item.id,
            categoryName: attr.categoryName,
            slug: attr.slug,
            mainImage: imageUrl
              ? {
                  id: attr.mainImage?.data?.id || attr.mainImage?.id,
                  url: fullImageUrl,
                  alternativeText: attr.mainImage?.data?.attributes?.alternativeText || attr.mainImage?.alternativeText,
                  caption: attr.mainImage?.data?.attributes?.caption || attr.mainImage?.caption,
                  formats: attr.mainImage?.data?.attributes?.formats || attr.mainImage?.formats,
                  ext: attr.mainImage?.data?.attributes?.ext || attr.mainImage?.ext,
                  mime: attr.mainImage?.data?.attributes?.mime || attr.mainImage?.mime,
                  name: attr.mainImage?.data?.attributes?.name || attr.mainImage?.name,
                  size: attr.mainImage?.data?.attributes?.size || attr.mainImage?.size,
                  width: attr.mainImage?.data?.attributes?.width || attr.mainImage?.width,
                  height: attr.mainImage?.data?.attributes?.height || attr.mainImage?.height,
                }
              : null,
          } as CategoryType;
        });

        const validCategories = categories.filter((cat: CategoryType | null): cat is CategoryType => cat !== null);

        console.log("✅ Final processed categories:", validCategories);
        
        setResult(validCategories);
        setLoading(false);
      } catch (err: any) {
        console.error("❌ Error fetching categories:", err);
        setError(err.message || "Error fetching categories");
        setLoading(false);
      }
    })();
  }, [url, backend]);

  return { loading, result, error };
}