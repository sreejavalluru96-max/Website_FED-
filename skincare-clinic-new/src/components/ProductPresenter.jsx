import { Link } from "react-router-dom";

function ProductPresenter({ products }) {
  return (
    <section className="products">
      <h2 className="section-title">
        Our Products
      </h2>

      <div className="product-grid">
        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="price">
                {product.price}
              </p>

              <Link
                className="btn"
                to={`/products/${product.id}`}
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductPresenter;