import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const [customerId, setCustomerId] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'CLIENT'>('CLIENT');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerId.trim()) {
      login(customerId.trim(), role);
      navigate('/');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏪 Hiberus Store</h1>
        <h2 style={styles.subtitle}>Iniciar Sesión</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>ID de Cliente:</label>
            <input
              type="text"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              placeholder="Ej: customer-123"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Rol:</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'ADMIN' | 'CLIENT')}
              style={styles.select}
            >
              <option value="CLIENT">Cliente</option>
              <option value="ADMIN">Administrador</option>
            </select>
          </div>

          <button type="submit" style={styles.button}>
            Ingresar
          </button>
        </form>

        <div style={styles.info}>
          <p style={styles.infoText}>💡 Sugerencias:</p>
          <ul style={styles.list}>
            <li>Cliente: customer-123</li>
            <li>Admin: admin-001</li>
          </ul>
          <p style={styles.note}>
            Este es un login simulado para la prueba técnica. No requiere
            registro previo.
          </p>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    padding: '1rem',
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    color: '#1e40af',
    marginBottom: '0.5rem',
  },
  subtitle: {
    textAlign: 'center',
    color: '#374151',
    marginBottom: '2rem',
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
  label: {
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  button: {
    backgroundColor: '#1e40af',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  info: {
    marginTop: '2rem',
    padding: '1rem',
    backgroundColor: '#f3f4f6',
    borderRadius: '4px',
  },
  infoText: {
    margin: '0 0 0.5rem 0',
    fontWeight: '500',
    color: '#374151',
  },
  list: {
    margin: '0.5rem 0',
    paddingLeft: '1.5rem',
    color: '#6b7280',
  },
  note: {
    fontSize: '0.85rem',
    color: '#6b7280',
    marginTop: '0.5rem',
  },
};

export default LoginPage;
