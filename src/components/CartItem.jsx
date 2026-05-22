import { CartContext } from "../context/CartContext";
import { ProductContext } from "../context/ProductContext";

function CartItem(){
    const { cartProducts , setCartProducts} = useContext(CartContext);
    const{products, setProducts}=useContext(ProductContext);
    
    return(
        <>
       { cartProducts.map((prod, index)=>{
        return(
            <>
            <h3>{prod.title}</h3>
                <img src={prod.img} alt="" />
                <p>{prod.price}</p>
                <button onClick={()=>{
                    const newCart=[...cartProducts];
                    const newProducts=[...products,
                        title=prod.title,
                        img=prod.img,
                        price=prod.price
                    ]
                    newCart.splice(index, 1)
                    setProducts(newProducts);
                    setCartProducts(newCart);
                }}>Remove</button>
            </>
        )
          
        })}
        </>
    )
    
}

export default CartItem;