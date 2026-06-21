"use client";

import { use } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { useRouter } from "next/navigation";

const products: Product[] = [
    { id: "1", name: "Running Shoes", price: 120 },
    { id: "2", name: "Product 2", price: 20 },
    { id: "3", name: "Product 3", price: 30 },
];

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const router = useRouter();
    const { addToCart } = useCart();
    const product = products.find((p) => p.id === resolvedParams.id);

    if (!product) {
        return <div>Product not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
        router.push("/cart");
    };

    return (
        <main>
            <h1 className="text-3xl font-bold mb-4" data-testid="product-detail-title">{product.name}</h1>
            <p className="text-xl text-gray-700 mb-6" data-testid="product-detail-price">${product.price}</p>

            <button
                onClick={handleAddToCart}
                data-testid="add-to-cart-button"
                className="bg-green-500 text-white px-6 py-3 rounded font-semibold hover:bg-green-600 transition"
            >
                Add to Cart
            </button>
        </main>
    );
}