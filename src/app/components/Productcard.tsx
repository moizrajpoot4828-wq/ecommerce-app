import Image from "next/image";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <Image
        src={product.image}
        alt={product.title}
        width={400}
        height={300}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-gray-600 text-sm mt-1">{product.description}</p>
        <p className="text-gray-900 font-bold mt-2">${product.price}</p>
        <button className="mt-3 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

