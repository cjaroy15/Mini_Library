// frontend/src/components/BooksList.js
import React, { useEffect, useState } from 'react';

export default function BooksList({ apiBase }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/books`);
      const data = await res.json();
      if (res.ok) setBooks(data.books || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <div>Loading books...</div>;
  if (books.length === 0) return <div>No books yet.</div>;

  return (
    <div>
      {books.map(b => (
        <div key={b._id} style={{ border: '1px solid #ddd', padding:12, marginBottom:8 }}>
          <div style={{ fontWeight:600 }}>{b.title} {b.year ? `(${b.year})` : ''}</div>
          <div style={{ fontStyle: 'italic' }}>{b.author}</div>
          <div>{b.description}</div>
          {b.createdBy && <div style={{ fontSize:12, color:'#555' }}>Added by: {b.createdBy.name} ({b.createdBy.role})</div>}
        </div>
      ))}
    </div>
  );
}
