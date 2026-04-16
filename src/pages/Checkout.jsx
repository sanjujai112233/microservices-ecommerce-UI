import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import api from "../api/api";

export default function Checkout() {
    const { cart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please login first");
            navigate("/login");
        }
    }, []);



    const placeOrder = async () => {
        try {
            await api.post("/order", {
                userId: 1,
                items: cart.map(p => ({
                    productId: p.id,
                    quantity: p.qty
                }))
            });
            alert("Order Placed");
            navigate("/orders/user/1");
        }
        catch(err){
            console.log(err);
            alert("order Failed");
        }
        
    };
    const total = cart.reduce((sum,item) => sum +item.price * item.qty,0);


    return (
        <div>
            <h2>Checkout</h2>
            {
                cart.map(item=> (
                    <div key={item.id}>
                        <h3>{item.name}</h3>
                        <p>Price: {item.price}</p>
                        <p>Qty: {item.qty}</p>
                        <p>Subtotal: Rs{item.price * item.qty}</p>
                    </div>

                ))
            }
            <h3>Total: Rs.{total}</h3>
            <button onClick={placeOrder}>Place Order</button>

        </div>
    );
}