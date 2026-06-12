import serum from "../assets/Serum.jpg";
import sunscreen from "../assets/Sunscreen.jpg";
import moisturizer from "../assets/Moisturizing.jpg";
import cleanser from "../assets/Facecleanser.jpg";
import nightCream from "../assets/Night Repair Cream.jpg";
import aloeVera from "../assets/Aloe Vera Gel.jpg";

import ProductPresenter from "./ProductPresenter";

function ProductContainer() {
  const products = [
    {
      id: 1,
      name: "Vitamin C Serum",
      price: "₹799",
      image: serum
    },
    {
      id: 2,
      name: "SPF 50 Sunscreen",
      price: "₹599",
      image: sunscreen
    },
    {
      id: 3,
      name: "Hydrating Moisturizer",
      price: "₹699",
      image: moisturizer
    },
    {
      id: 4,
      name: "Face Cleanser",
      price: "₹499",
      image: cleanser
    },
    {
      id: 5,
      name: "Night Repair Cream",
      price: "₹899",
      image: nightCream
    },
    {
      id: 6,
      name: "Aloe Vera Gel",
      price: "₹399",
      image: aloeVera
    }
  ];

  return <ProductPresenter products={products} />;
}

export default ProductContainer;