/* eslint-disable @next/next/no-img-element */
"use client";

import { useGetCategories } from "@/api/getProducts";
import Link from "next/link";
import { ResponseType } from "@/types/response";
import { CategoryType } from "@/types/category";

const ChooseCategory = () => {
  const { result, loading }: ResponseType = useGetCategories();
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL;

  console.log("Backend URL:", backend);
  console.log("Result data:", result);

  return (
    <div className="max-w-6xl py-4 mx-auto sm:py-16 sm:px-24">
      <h3 className="px-6 pb-4 text-3xl sm:pb-8">
        Elige el producto de tu interés
      </h3>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {!loading &&
          result?.map((category: CategoryType) => {
            // Ahora usamos llaves {} en lugar de paréntesis
            const rawUrl = category.mainImage?.url;

            const imageUrl = rawUrl
              ? rawUrl.startsWith("http")
                ? rawUrl
                : `${backend}${rawUrl}`
              : "/placeholder.jpg";

            // Ahora los console.log SÍ funcionarán
            console.log("Category:", category.categoryName);
            console.log("rawUrl => ", rawUrl);
            console.log("backend => ", backend);
            console.log("FINAL => ", imageUrl);

            // Necesitamos hacer return explícito
            return (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="relative max-w-xs mx-auto overflow-hidden bg-no-repeat bg-cover rounded-lg"
              >
                <img
                  src={imageUrl}
                  alt={category.categoryName}
                  className="max-w-[270px] transition duration-300 ease-in-out rounded-lg hover:scale-110"
                  onError={(e) => {
                    console.error("Error loading image:", imageUrl);
                    e.currentTarget.src = "/placeholder.jpg";
                  }}
                />

                <p className="absolute w-full py-2 text-lg font-bold text-center text-white bottom-5 backdrop-blur-lg">
                  {category.categoryName}
                </p>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default ChooseCategory;