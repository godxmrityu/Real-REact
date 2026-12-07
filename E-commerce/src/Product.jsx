function Product(props) {
    return (
       <>
       <div className="product-card">
            <img src={props.image} alt={props.name} />
            <h2>{props.name}</h2>
            <p className="Description">
            {props.description}
            </p>
            <p class="price">
                ₹ {props.price}
            </p>

            <p className="availability">
                Available:{" "}
                <span className={props.available ? "available" : "not-available"}>
                    {props.available ? "Yes" : "No"}
                </span>
            </p>
            
            <div className="box-flex">
            <button className="cart-button" disabled={!props.available}>
                Add to Cart
            </button>

            <button >
                Remove from cart
            </button>
            </div>
       </div>
       </>
    )
}

export default Product