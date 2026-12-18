import Image from "next/image";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full w-full flex-col rounded-3xl bg-white p-4 shadow-sm">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="h-full w-full object-contain"
        />
      </div>

      <h2 className="mt-4 text-xl font-bold text-neutral-900">
        {product.title}
      </h2>
      <p className="mt-2 text-sm leading-5 text-gray-600">
        {product.description}
      </p>
      <p className="mt-auto pt-2 text-sm text-neutral-900">{product.price} ₽</p>

      <button
        type="button"
        className="mt-4 self-start rounded-full bg-blue-900 px-6 py-2 text-xs font-medium tracking-wide text-white uppercase transition-colors duration-200 hover:bg-blue-800"
      >
        в корзину
      </button>
    </article>
  );
}
