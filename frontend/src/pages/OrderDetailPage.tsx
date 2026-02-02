import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { Order, PaymentData } from '../types';
import Header from '../components/Header';

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);
      const orderData = await orderAPI.getOrder(Number(id));
      setOrder(orderData);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al cargar el pedido');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!order) return;

    try {
      setProcessing(true);
      const updatedOrder = await orderAPI.checkout(order.id, {
        payment: paymentData,
      });
      setOrder(updatedOrder);
      setShowCheckout(false);
      alert('¡Pago procesado exitosamente!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Error al procesar el pago');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Header />
        <div style={styles.container}>
          <p style={styles.message}>Cargando pedido...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div>
        <Header />
        <div style={styles.container}>
          <p style={styles.error}>{error || 'Pedido no encontrado'}</p>
          <button style={styles.button} onClick={() => navigate('/')}>
            Volver al catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div style={styles.container}>
        <h1 style={styles.title}>Pedido #{order.id}</h1>

        <div style={styles.orderCard}>
          <div style={styles.orderHeader}>
            <div>
              <p style={styles.label}>Cliente:</p>
              <p style={styles.value}>{order.customerId}</p>
            </div>
            <div>
              <p style={styles.label}>Estado:</p>
              <span style={getStatusStyle(order.status)}>{order.status.toUpperCase()}</span>
            </div>
            <div>
              <p style={styles.label}>Fecha:</p>
              <p style={styles.value}>{new Date(order.createdAt).toLocaleString()}</p>
            </div>
          </div>

          <div style={styles.items}>
            <h2 style={styles.subtitle}>Items del Pedido</h2>
            {order.items.map((item) => (
              <div key={item.id} style={styles.item}>
                <div>
                  <p style={styles.itemName}>{item.product.name}</p>
                  <p style={styles.itemDetails}>
                    ${item.unitPrice} x {item.quantity} unidades
                  </p>
                </div>
                <p style={styles.itemTotal}>${item.subtotal}</p>
              </div>
            ))}
          </div>

          <div style={styles.total}>
            <span style={styles.totalLabel}>Total:</span>
            <span style={styles.totalAmount}>${order.total}</span>
          </div>

          {order.status === 'pending' && !showCheckout && (
            <button
              style={styles.checkoutButton}
              onClick={() => setShowCheckout(true)}
            >
              Proceder al Pago
            </button>
          )}

          {order.status === 'paid' && (
            <div style={styles.successMessage}>
              ✅ Pedido pagado exitosamente
            </div>
          )}
        </div>

        {showCheckout && order.status === 'pending' && (
          <div style={styles.checkoutCard}>
            <h2 style={styles.subtitle}>Información de Pago</h2>
            <form onSubmit={handleCheckout} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Número de Tarjeta:</label>
                <input
                  type="text"
                  placeholder="4111 1111 1111 1111"
                  value={paymentData.cardNumber}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, cardNumber: e.target.value })
                  }
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Titular:</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={paymentData.cardHolder}
                  onChange={(e) =>
                    setPaymentData({ ...paymentData, cardHolder: e.target.value })
                  }
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Expiración:</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={paymentData.expiryDate}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, expiryDate: e.target.value })
                    }
                    required
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>CVV:</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={(e) =>
                      setPaymentData({ ...paymentData, cvv: e.target.value })
                    }
                    required
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.buttonGroup}>
                <button
                  type="button"
                  style={styles.cancelButton}
                  onClick={() => setShowCheckout(false)}
                  disabled={processing}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={styles.payButton}
                  disabled={processing}
                >
                  {processing ? 'Procesando...' : `Pagar $${order.total}`}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const getStatusStyle = (status: string): React.CSSProperties => {
  const baseStyle: React.CSSProperties = {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontWeight: 'bold',
  };

  switch (status) {
    case 'pending':
      return { ...baseStyle, backgroundColor: '#fef3c7', color: '#92400e' };
    case 'paid':
      return { ...baseStyle, backgroundColor: '#d1fae5', color: '#065f46' };
    case 'cancelled':
      return { ...baseStyle, backgroundColor: '#fee2e2', color: '#991b1b' };
    default:
      return baseStyle;
  }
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
  orderCard: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '2rem',
    marginBottom: '2rem',
  },
  orderHeader: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #e5e7eb',
  },
  label: {
    fontSize: '0.9rem',
    color: '#6b7280',
    margin: '0 0 0.25rem 0',
  },
  value: {
    fontSize: '1rem',
    color: '#1f2937',
    margin: 0,
    fontWeight: '500',
  },
  subtitle: {
    color: '#1f2937',
    marginBottom: '1rem',
  },
  items: {
    marginBottom: '1.5rem',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
    backgroundColor: '#f9fafb',
    borderRadius: '4px',
    marginBottom: '0.5rem',
  },
  itemName: {
    margin: '0 0 0.25rem 0',
    fontWeight: '500',
    color: '#1f2937',
  },
  itemDetails: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#6b7280',
  },
  itemTotal: {
    margin: 0,
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#1e40af',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '1rem',
    borderTop: '2px solid #e5e7eb',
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
  successMessage: {
    textAlign: 'center',
    padding: '1rem',
    backgroundColor: '#d1fae5',
    color: '#065f46',
    borderRadius: '4px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
  checkoutCard: {
    backgroundColor: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '1rem',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  payButton: {
    flex: 2,
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  message: {
    textAlign: 'center',
    color: '#6b7280',
    padding: '2rem',
  },
  error: {
    textAlign: 'center',
    color: '#dc2626',
    padding: '1rem',
    backgroundColor: '#fee2e2',
    borderRadius: '4px',
    marginBottom: '1rem',
  },
  button: {
    backgroundColor: '#1e40af',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'block',
    margin: '0 auto',
  },
};

export default OrderDetailPage;
