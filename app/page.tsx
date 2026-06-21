import Link from "next/link";
import { Product } from "@/types";

const products: Product[] = [
    { id: "1", name: "Product 1", price: 10 },
    { id: "2", name: "Product 2", price: 20 },
    { id: "3", name: "Product 3", price: 30 },
];

export default function Home() {
    return (
        <main>
            <h1 className="text-3xl font-bold mb-6">Products</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map((p) => (
                    <div key={p.id} className="border rounded p-4 shadow flex flex-col justify-between">
                        <div>
                            <h2 className="text-xl font-semibold mb-2">{p.name}</h2>
                            <p className="text-gray-600 mb-4">${p.price}</p>
                        </div>
                        <Link
                            href={`/product/${p.id}`}
                            className="bg-blue-500 text-white text-center py-2 rounded hover:bg-blue-600 transition"
                        >
                            View Product
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
}