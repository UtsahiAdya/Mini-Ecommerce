function ProductDetails(prop){
 const params = useParams();
  const product =
        props.products[params.id];
    if (!product) {

        return (

            <h2>

                Product Not Found

            </h2>

        )

    }

    return(
        <div>
             

            <h2>Product Details</h2>

            <p>Name: {product.title}</p>

            <p>Image: {product.img}</p>

            <p>Price: {product.price}</p>
            </div>
    )
}

export default ProductDetails;