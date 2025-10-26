import { notFound } from "next/navigation";
import { Product } from "@/types";
import Button from "@/app/components/Button";

const products: Product[] = [
  { id: 1, title: "T-shirt", description: "Cotton T-shirt", price: 20, image: "/products/product1.jpg" },
  { id: 2, title: "Sneakers", description: "Running shoes", price: 50, image: "/products/product2.jpg" },
];

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number(params.id));
  if (!product) return notFound();

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6">
      <img src={product.image} alt={product.title} className="w-full h-60 object-cover rounded-md" />
      <h2 className="text-2xl font-bold mt-4">{product.title}</h2>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <p className="text-xl font-bold text-gray-900 mt-4">${product.price}</p>
      <Button className="mt-4">Add to Cart</Button>
    </div>
  );
}
