import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard()
{
    const [products, setProducts] = useState([]);

    useEffect(()=> {
        api.get("/product").then(
            res => setProducts(res.data));
    },[]);

    return (
        <div>
            <h2>Admin Dashboard</h2>

            <h3>Products</h3>
            {products.map(p=> (
                <div key = {p.id}>
                    {p.name} - {p.price}
                </div>
            ))}
        </div>
    );
}