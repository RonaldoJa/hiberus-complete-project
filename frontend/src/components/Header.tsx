import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <h1 style={styles.logo} onClick={() => navigate('/')}>
          🏪 Hiberus Store
        </h1>

        <nav style={styles.nav}>
          {user && (
            <>
              <button
                style={styles.navButton}
                onClick={() => navigate('/')}
              >
                Catálogo
              </button>

              {user.role === 'ADMIN' && (
                <button
                  style={styles.navButton}
                  onClick={() => navigate('/admin/products')}
                >
                  Admin
                </button>
              )}

              <button
                style={styles.cartButton}
                onClick={() => navigate('/cart')}
              >
                🛒 Carrito ({getTotalItems()})
              </button>

              <div style={styles.userInfo}>
                <span style={styles.userName}>
                  {user.customerId} ({user.role})
                </span>
                <button style={styles.logoutButton} onClick={handleLogout}>
                  Salir
                </button>
              </div>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    backgroundColor: '#1e40af',
    color: 'white',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    margin: 0,
    fontSize: '1.5rem',
    cursor: 'pointer',
  },
  nav: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  navButton: {
    backgroundColor: 'transparent',
    color: 'white',
    border: '1px solid white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  cartButton: {
    backgroundColor: '#f59e0b',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  userName: {
    fontSize: '0.9rem',
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};

export default Header;
