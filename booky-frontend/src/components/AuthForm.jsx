import React, { useState } from 'react';

export default function AuthForm({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      alert("Registration Successful! Switching to login view.");
      setIsRegister(false);
    } else {
      // Direct mock authorization mapping to your wireframe defaults
      onLoginSuccess({ name: "Test", email: formData.email });
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        padding: '32px',
        border: '1px solid #E5E7EB',
        borderRadius: '16px',
        backgroundColor: '#FFF',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '24px' }}>🌀</span>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#111827' }}>Booky</h2>
          </div>
          <p style={{ margin: 0, fontSize: '14px', color: '#6B7280' }}>
            {isRegister ? 'Create your account to start borrowing books.' : 'Sign in to manage your library account.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px', color: '#374151' }}>Name</label>
                <input type="text" name="name" required onChange={handleInputChange} style={inputStyle} placeholder="Test" />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px', color: '#374151' }}>Nomor Handphone</label>
                <input type="text" name="phone" required onChange={handleInputChange} style={inputStyle} placeholder="08123456789" />
              </div>
            </>
          )}

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px', color: '#374151' }}>Email</label>
            <input type="email" name="email" required onChange={handleInputChange} style={inputStyle} placeholder="johndoe@email.com" />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px', color: '#374151' }}>Password</label>
            <input type="password" name="password" required onChange={handleInputChange} style={inputStyle} placeholder="••••••••" />
          </div>

          {isRegister && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '6px', color: '#374151' }}>Confirm Password</label>
              <input type="password" name="confirmPassword" required onChange={handleInputChange} style={inputStyle} placeholder="••••••••" />
            </div>
          )}

          <button type="submit" style={{
            width: '100%',
            backgroundColor: '#2563EB',
            color: '#FFF',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px'
          }}>
            {isRegister ? 'Submit' : 'Login'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: '#4B5563' }}>
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <span 
            onClick={() => setIsRegister(!isRegister)} 
            style={{ color: '#2563EB', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}
          >
            {isRegister ? 'Login' : 'Register'}
          </span>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #D1D5DB',
  borderRadius: '8px',
  boxSizing: 'border-box',
  fontSize: '14px',
  outline: 'none'
};