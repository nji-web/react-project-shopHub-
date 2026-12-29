/* eslint-disable react/prop-types */
import { createContext,useContext,useState } from "react";
import { getProductById } from "../data/product";

 const CartContext = createContext(null);

export default function CartProvider({children}){
    const [cartItems,setCartItems] = useState([]);

    function addToCart(productId){
        const existing = cartItems.find((item)=>item.id === productId);
        if(existing){
            const currentQuantity = existing.quantity;
            const updatedCartItems = cartItems.map((item)=>{
                if(item.id=== productId){
                    return {id: productId ,quantity:currentQuantity + 1};
                }
                return item;
            });
            setCartItems(updatedCartItems);
        }else{
            setCartItems([...cartItems,{id: productId,quantity:1}]); // this how add a new item to a list that is a state
        }
    }

function getCartItemsWithProducts(){
    return cartItems.map((item)=>({
        ...item,
        product: getProductById(item.id)
    })).filter(item => item.product);
}
function clearCart(){
    setCartItems([]);
}

function removeFromCart(productId){
    setCartItems(cartItems.filter((item)=>item.id !== productId));
}
function updateQuantity(productId,quantity){
    if(quantity <= 0){
        removeFromCart(productId);
        return;
    }
    setCartItems(cartItems.map((item)=>
        item.id === productId ? {...item, quantity} : item
    ))
}
function getCartTotal(){
    const Total = cartItems.reduce((total,item)=>{
        const product = getProductById(item.id);
        if(product){
            return total + product.price * item.quantity;
        }
        return total;
    },0);
    return Total;
}


       return <CartContext.Provider value={{addToCart, cartItems, getCartItemsWithProducts, removeFromCart, updateQuantity, getCartTotal, clearCart}}>{children}</CartContext.Provider>
}
export function useCart() {
  const context = useContext(CartContext);

  return context;
}