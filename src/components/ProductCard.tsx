import type { Product } from "../types/Product";

interface Props {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard = ({ product, onViewDetails }: Props) => {
  return (
    <div className="card">
      <div className="card-content">
        <img
          src={product.image}
          alt={product.title}
          className="card-image"
        />

        <h3>{product.title}</h3>

        <p className="category">{product.category}</p>

        <p className="price">${product.price}</p>

        {product.rating && (
          <p className="rating">⭐ {product.rating.rate}</p>
        )}
      </div>

      <button onClick={() => onViewDetails(product)}>
        View Details
      </button>
    </div>
  );
};

export default ProductCard;