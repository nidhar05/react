import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

export default function Home() {
    const [search, setSearch] = useState("");
    const filteredProducts = search
        ? products.filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
        )
        : products;
    return (
        <div>
            <Navbar setSearch={setSearch} />
            <h1 style={{ textAlign: "center" }}>
                Welcome to ShopSphere
            </h1>

            <div className="grid">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))
                ) : (
                    <h2 className="no-data">
                        No products found. Try searching something else.
                    </h2>
                )}
            </div>
        </div>
    );
}