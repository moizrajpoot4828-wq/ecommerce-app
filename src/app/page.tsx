import Link from "next/link";

import ProductCard from "./components/Productcard";
import { Product } from "../types";


const featuredProducts: Product[] = [
  { id: 1, title: "Auto Car", description: "Comfortable Car", price: 20, image: "/car1.jpg" },
  { id: 2, title: "Sport Car", description: "Stylish car", price: 50, image: "/car2.jpg" },
  { id: 3, title: "Luxury Car", description:  "spacious car", price: 35, image: "/car3.jpg" },
];

export default function HomePage() {
  return (
    <section>
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold">Welcome to ShopBrand</h1>
        <p className="mt-4 text-gray-600">
          Discover the latest products at the best prices.
        </p>
        <Link
          href="/products"
          className="inline-block mt-6 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
        >
          Shop Now
        </Link>
      </div>

      <h2 className="text-2xl font-bold text-center mb-6">Featured Products</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

