"use client";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, clearCart, isHydrated } = useCart();

    if (!isHydrated) {
        return <main className="p-8"><p>Loading cart...</p></main>;
    }

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <main>
            <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul className="space-y-4 mb-8">
                        {cart.map((item) => (
                            <li key={item.id} className="flex justify-between items-center border-b pb-4">
                                <div>
                                    <h2 className="text-xl font-semibold">{item.name}</h2>
                                    <p className="text-gray-600">
                                        ${item.price} x {item.quantity} = ${item.price * item.quantity}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex justify-between items-center border-t pt-4">
                        <h2 className="text-xl font-bold">Total: ${total}</h2>
                        <button
                            onClick={clearCart}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}