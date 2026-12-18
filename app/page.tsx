import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="sr-only">Коллекция посуды</h1>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <div className="mt-10 flex justify-center sm:mt-12">
        <button
          type="button"
          className="w-full rounded-full bg-blue-900 px-14 py-4 text-sm font-medium tracking-wide text-white uppercase transition-colors duration-200 hover:bg-blue-800 sm:w-auto"
        >
          Смотреть всю коллекцию
        </button>
      </div>
    </main>
  );
}
