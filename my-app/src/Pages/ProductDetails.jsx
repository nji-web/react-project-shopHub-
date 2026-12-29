import {useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../data/product";
import { useCart } from "../context/CartContext";
export default function ProductDetails(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [product,setProduct] = useState(null);
    const { cartItems, addToCart } = useCart();
    useEffect(()=>{
        const foundProduct = getProductById(id);

        if(!foundProduct){
            navigate("/"); // Redirect to home if product not found
            return;
        }
        setProduct(foundProduct);
    },[id]);

if(!product){
    return <h1>Loading......</h1>
}

const productInCart = cartItems.find((item) => item.id === product.id);

const productQuantityLabel = productInCart
    ? `(${productInCart.quantity})`
    : "";

    return(
        <div className="page">
            <div className="container">
                <div className="product-detail">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name}  />
                    </div>
                    <div className="product-detail-content">
                        <div className="product-detail-name">{product.name}</div>
                        <div className="product-detail-price">{product.price}</div>
                        <div className="product-detail-description">{product.description}</div>
                        <button className="btn btn-primary" onClick={() => addToCart(product.id)}>
                            Add to Cart {productQuantityLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}