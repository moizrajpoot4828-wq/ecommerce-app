"use client";

import { useState } from "react";
import { CartItem } from "@/types";
import Button from "../components/Button";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, title: "sport car", description: "Auto car", price: 2000, image: "/products/product1.jpg", quantity: 2 },
  ]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p>${item.price} x {item.quantity}</p>
              </div>
              <p className="font-bold">${item.price * item.quantity}</p>
            </div>
          ))}
          <div className="flex justify-between items-center font-bold text-xl mt-4">
            <p>Total:</p>
            <p>${total}</p>
          </div>
          <Button className="mt-4 w-full">Checkout</Button>
        </div>
      )}
    </section>
  );
}
