"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function CartNav() {
    const { cart, isHydrated } = useCart();

    const count = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <Link href="/cart" className="text-blue-500 font-semibold p-2">
            Cart {isHydrated && count > 0 ? `(${count})` : "(0)"}
        </Link>
    );
}