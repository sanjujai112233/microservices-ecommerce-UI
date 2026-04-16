import {  Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Products from "../pages/Products";
import Register from "../pages/Register";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Orders from "../pages/Orders";
import AdminDashboard from "../pages/AdminDashboard";


export default function AppRoutes() {
    return (
        
            <Routes>
                <Route path="/" element={<Products />}></Route>
                <Route path="/login" element={<Login />}></Route>
                <Route path="/register" element={<Register />}></Route>
                <Route path="/product/:id" element={<ProductDetails />}></Route>
                <Route path="/cart" element={<Cart />}></Route>
                <Route path="/checkout" element={<Checkout />}></Route>
                <Route path="/order" element={<Orders />}></Route>
                <Route path="/admin" element={<AdminDashboard />}></Route>
            </Routes>
        

    );
}