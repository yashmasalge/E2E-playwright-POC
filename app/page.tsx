"use client";

import Link from "next/link";
import { Product } from "@/types";
import { useState } from "react";

const products: Product[] = [
    { id: "1", name: "Running Shoes", price: 120 },
    { id: "2", name: "Product 2", price: 20 },
    { id: "3", name: "Product 3", price: 30 },
];

export default function Home() {
    const [search, setSearch] = useState("");
    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <main>
            <h1 className="text-3xl font-bold mb-6">Products</h1>
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded p-2 w-full max-w-md"
                    data-testid="search-input"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                    <div key={p.id} className="border rounded p-4 shadow flex flex-col justify-between" data-testid={`product-card-${p.id}`}>
                        <div>
                            <h2 className="text-xl font-semibold mb-2" data-testid={`product-title-${p.id}`}>{p.name}</h2>
                            <p className="text-gray-600 mb-4" data-testid={`product-price-${p.id}`}>${p.price}</p>
                        </div>
                        <Link
                            href={`/product/${p.id}`}
                            className="bg-blue-500 text-white text-center py-2 rounded hover:bg-blue-600 transition"
                            data-testid={`view-product-${p.id}`}
                        >
                            View Product
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
}