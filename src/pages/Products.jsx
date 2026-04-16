import { useState, useEffect } from "react";
import api from "../api/api";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get("/product").then((res) => {
            console.log("API DATA", res.data);
            setProducts(res.data);
        });
    }, []);


    return (
        <div>
            <h2>Products</h2>

            {products.map((p) => (
                <div key={p.id}>
                    <h3>{p.name}</h3>
                    <p>{p.price}</p>
                </div>
            ))}
        </div>


    );
}