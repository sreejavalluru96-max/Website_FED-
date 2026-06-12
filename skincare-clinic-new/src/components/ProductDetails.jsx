import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  return (
    <section className="product-details">
      <h2>Product Details</h2>

      <h3>Selected Product ID: {id}</h3>
    </section>
  );
}

export default ProductDetails;