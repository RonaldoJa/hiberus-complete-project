import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import Header from '../components/Header';

const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCreateOrder = async () => {
    if (cart.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    try {
      const orderData = {
        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      };

      const order = await orderAPI.createOrder(orderData);
      clearCart();
      navigate(`/orders/${order.id}`);
    } catch (error: any) {
      alert(error.response?.data?.error || 'Error al crear el pedido');
    }
  };

  return (
    <div>
      <Header />
      <div style={styles.container}>
        <h1 style={styles.title}>Carrito de Compras</h1>

        {cart.length === 0 ? (
          <div style={styles.emptyCart}>
            <p style={styles.emptyMessage}>Tu carrito está vacío</p>
            <button style={styles.shopButton} onClick={() => navigate('/')}>
              Ir al catálogo
            </button>
          </div>
        ) : (
          <>
            <div style={styles.cartItems}>
              {cart.map((item) => (
                <div key={item.product.id} style={styles.cartItem}>
                  <div style={styles.itemInfo}>
                    <h3 style={styles.itemName}>{item.product.name}</h3>
                    <p style={styles.itemPrice}>
                      ${item.product.price} x {item.quantity} = $
                      {(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div style={styles.itemActions}>
                    <div style={styles.quantityControl}>
                      <button
                        style={styles.quantityButton}
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span style={styles.quantity}>{item.quantity}</span>
                      <button
                        style={styles.quantityButton}
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.product.stock}
                      >
                        +
                      </button>
                    </div>

                    <button
                      style={styles.removeButton}
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.summary}>
              <div style={styles.total}>
                <span style={styles.totalLabel}>Total:</span>
                <span style={styles.totalAmount}>${getTotalPrice()}</span>
              </div>

              <button style={styles.checkoutButton} onClick={handleCreateOrder}>
                Crear Pedido
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  title: {
    color: '#1f2937',
    marginBottom: '2rem',
  },
  emptyCart: {
    textAlign: 'center',
    padding: '4rem 2rem',
  },
  emptyMessage: {
    fontSize: '1.2rem',
    color: '#6b7280',
    marginBottom: '1.5rem',
  },
  shopButton: {
    backgroundColor: '#1e40af',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '2rem',
  },
  cartItem: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    margin: '0 0 0.5rem 0',
    color: '#1f2937',
  },
  itemPrice: {
    color: '#6b7280',
    margin: 0,
  },
  itemActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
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
  quantity: {
    padding: '0 1rem',
    minWidth: '40px',
    textAlign: 'center',
  },
  removeButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  summary: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '1.5rem',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  totalLabel: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1f2937',
  },
  totalAmount: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1e40af',
  },
  checkoutButton: {
    width: '100%',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
};

export default CartPage;
