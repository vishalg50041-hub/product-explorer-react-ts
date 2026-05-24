import type { Product } from "../types/Product";
interface Props {
  product: Product | null;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: Props) => {
  if (!product) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          X
        </button>

        <img src={product.image} alt={product.title} className="modal-image" />

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Price:</strong> ${product.price}
        </p>

        {product.rating && (
          <p>
            <strong>Rating:</strong> ⭐ {product.rating.rate}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductModal;