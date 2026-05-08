"use client";

import { useEffect, useState } from "react";
import { ProductType } from "@/types/product";

// Hook para obtener todas las categorías
export function useGetAllCategories() {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL;
  const url = `${backend}/api/categories?populate=*`;
  
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const json = await res.json();
        setResult(json);
        setLoading(false);
      } catch (err: any) {
        setError(err.message || "Error fetching categories");
        setLoading(false);
      }
    })();
  }, [url]);

  return { loading, result, error };
}

// Hook para obtener productos filtrados por categoría (slug)
export function useGetCategories(categorySlug: string | string[]) {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL;
  
  // Convierte el slug a string si viene como array
  const slug = Array.isArray(categorySlug) ? categorySlug[0] : categorySlug;
  
  const url = `${backend}/api/products?filters[category][slug][$eq]=${slug}&populate=*`;
  
  const [result, setResult] = useState<ProductType[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        console.log("🔍 Fetching products from:", url);
        
        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const json = await res.json();
        
        console.log("📦 Products API Response:", json);
        
        // Strapi v4 devuelve { data: [...] }
        const products = json.data || json;
        
        setResult(products);
        setLoading(false);
      } catch (err: any) {
        console.error("❌ Error fetching products:", err);
        setError(err.message || "Error fetching products");
        setLoading(false);
      }
    })();
  }, [url, slug]);

  return { loading, result, error };
}

// Hook adicional por si necesitas obtener un producto individual
export function useGetProductBySlug(productSlug: string | string[]) {
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL;
  
  const slug = Array.isArray(productSlug) ? productSlug[0] : productSlug;
  
  const url = `${backend}/api/products?filters[slug][$eq]=${slug}&populate=*`;
  
  const [result, setResult] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(url);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const json = await res.json();
        
        // Strapi devuelve un array, tomamos el primer elemento
        const product = json.data?.[0] || json[0] || null;
        
        setResult(product);
        setLoading(false);
      } catch (err: any) {
        console.error("❌ Error fetching product:", err);
        setError(err.message || "Error fetching product");
        setLoading(false);
      }
    })();
  }, [url, slug]);

  return { loading, result, error };
}