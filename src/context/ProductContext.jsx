import { createContext } from "react";
import useFetch from "../hooks/useFetch";

export const ProductContext=createContext();

function ProductProvider({children}){
    const[products, setProduct]=useFetch("https://fakestoreapi.com/products");
return(
    <ProductContext.Provider
    value={{products,
        setProduct
    }}
    >
{children}
    </ProductContext.Provider>
)
}

export default ProductProvider;