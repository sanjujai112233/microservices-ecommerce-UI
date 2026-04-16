import { useEffect, useState } from "react";
import api from "../api/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/order/user/1").then(res => {setOrders(res.data);});
    
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map(o => (
        <div key={o.id}>
          Order #{o.id} - {o.status}
        </div>
      ))}
    </div>
  );
}