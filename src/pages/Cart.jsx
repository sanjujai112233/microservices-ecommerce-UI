import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";


export default function Cart() {
  const navigate = useNavigate();
  const {  cart, increaseQty, decreaseQty, removeItem } = useCart();

  if(cart.length ===0) return <h3>Cart is Empty</h3>

  return (
    <div>
      <h2>Cart</h2>
      
      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.price}</p>

          <button onClick={() => increaseQty(item.id)}> + </button>
          <span> {item.qty}</span>
          <button onClick={() => decreaseQty(item.id)}> - </button>
          <button onClick={() => removeItem(item.id)}>Remove</button>
          
        </div>
      ))}
      <button
          disabled={cart.length===0}
           onClick={()=> navigate("/checkout")}>
            Go to Checkout</button>
    </div>
  );
}

