import React from "react";
import { useCart } from "./CartContext";
import { Button } from "../ui/button";

export function CartList() {
  const { cart, updateItem, removeItem } = useCart();

  return (
    <div className="space-y-4">
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b pb-2"
        >
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-gray-600">${item.price}</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => updateItem(item.id, parseInt(e.target.value))}
              className="w-16 border rounded p-1"
              min={1}
            />
            <Button variant="danger" onClick={() => removeItem(item.id)}>
              X
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
