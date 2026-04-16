import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);


    useEffect(() => {
        api.get(`/product/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.log(err));
    }, [id]);
    if (!product) return <div>Loading....</div>



    return (
        <div>
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <button  onClick={() => {
                console.log("Clicked",product);
                addToCart(product);}}>Add to cart</button>
        </div>
    );
}