import { createContext, useContext, useState } from "react";

export const CartContext=createContext();

function CartProvider({children}){
    const[cartProducts, setCartProducts ]=useState([]);
    function pushToCart(product){
        const updatedCartProducts=[...cartProducts,
            title=product.title,
            img=product.img,
            price=product.price

        ]
        setCartProducts(updatedCartProducts);
    }

    return(
        <CartContext.Provider
        value={{cartProducts, pushToCart, setCartProducts}}
        >
{children}
        </CartContext.Provider>
    )

}

export default CartProvider;