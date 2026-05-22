import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";
import useFetch from "../hooks/useFetch";
import { ProductContext } from "../context/ProductContext";

function Products(){
    const{products, setProducts}=useContext(ProductContext);
    const{user, login, logout}=useContext(AuthContext)
    

    return(
        <>
   {
            user===""?
            <button onClick={login} >Logout</button>
           : 
           <>
            {products.map(()=>{
                <ProductCard products={products} setProduct={setProducts} />
            })}
            <button onClick={logout} >Logout</button>
            </>
         }
        </>
    )
}

export default Products;