import { useContext } from "react";
import { CartContext } from "../context/CartContext";


function ProductCard(props) {
    const { cartProducts, pushToCart } = useContext(CartContext);
    return (
        <div>
          {  props.map((prop, index)=>{
            return (
            <div key={index}>
                  <Link

                      to={`/products/details/${index}`}

                    >

                      View Details

                    </Link>
                <h3>{prop.title}</h3>
                <img src={prop.img} alt="" />
                <p>{prop.price}</p>
                <button onClick={() => {
                    pushToCart(props)
                    const newProducts = [...props.products]
                    newProducts.splice(index, 1)
                    setProducts(newProducts);
                }}>Add To Cart</button>
            </div>
            )
             })}

        </div>
    )
}

export default ProductCard;