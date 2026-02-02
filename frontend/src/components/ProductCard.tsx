import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= product.stock) {
      onAddToCart(product, quantity);
      setQuantity(1);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h3 style={styles.productName}>{product.name}</h3>
        <span style={styles.price}>${product.price}</span>
      </div>

      <p style={styles.description}>
        {product.description || 'Sin descripción'}
      </p>

      <div style={styles.stockInfo}>
        <span style={product.stock > 0 ? styles.inStock : styles.outOfStock}>
          {product.stock > 0 ? `Stock: ${product.stock}` : 'Sin stock'}
        </span>
      </div>

      {product.stock > 0 && (
        <div style={styles.actions}>
          <div style={styles.quantityControl}>
            <button
              style={styles.quantityButton}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.min(product.stock, parseInt(e.target.value) || 1))
              }
              style={styles.quantityInput}
            />
            <button
              style={styles.quantityButton}
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            >
              +
            </button>
          </div>

          <button style={styles.addButton} onClick={handleAddToCart}>
            Agregar al carrito
          </button>
        </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1rem',
    backgroundColor: 'white',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.5rem',
  },
  productName: {
    margin: 0,
    fontSize: '1.1rem',
    color: '#1f2937',
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1e40af',
  },
  description: {
    color: '#6b7280',
    fontSize: '0.9rem',
    marginBottom: '1rem',
  },
  stockInfo: {
    marginBottom: '1rem',
  },
  inStock: {
    color: '#10b981',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  outOfStock: {
    color: '#dc2626',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
  },
  quantityButton: {
    backgroundColor: '#f3f4f6',
    border: 'none',
    padding: '0.5rem 0.75rem',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  quantityInput: {
    width: '50px',
    border: 'none',
    textAlign: 'center',
    fontSize: '1rem',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#1e40af',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
};

export default ProductCard;
