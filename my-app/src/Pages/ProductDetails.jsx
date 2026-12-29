import {useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../data/product";

export default function ProductDetails(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [product,setProduct] = useState(null);
    useEffect(()=>{
        const foundProduct = getProductById(id);

        if(!foundProduct){
            navigate("/"); // Redirect to home if product not found
            return;
        }
        setProduct(foundProduct);
    },[id]);
    return(
        <div>
            ProductDetails Page {id}
        </div>
    )
}