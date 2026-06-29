import React from 'react';

// CRITICAL: Make sure both 'export' and 'default' are right here before 'function'!
export default function BookCard({ book }) {
  return (
    <div style={{
      border: '1px solid #E5E7EB',
      borderRadius: '12px',
      padding: '16px',
      backgroundColor: '#FFF',
      width: '180px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        height: '220px',
        backgroundColor: '#E5E7EB',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        color: '#4B5563',
        fontSize: '14px',
        textAlign: 'center',
        padding: '8px'
      }}>
        {book.title}
      </div>
      <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 'bold', textTransform: 'uppercase' }}>
        {book.category}
      </span>
      <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '600', color: '#111827' }}>
        {book.title}
      </h4>
      <p style={{ margin: '0', fontSize: '13px', color: '#6B7280' }}>
        {book.author}
      </p>
      <button style={{
        marginTop: '8px',
        backgroundColor: '#2563EB',
        color: '#FFF',
        border: 'none',
        borderRadius: '6px',
        padding: '8px',
        fontWeight: '600',
        cursor: 'pointer',
        fontSize: '13px'
      }}>
        Borrow Book
      </button>
    </div>
  );
}