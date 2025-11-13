// frontend/src/components/AddBook.js
import React, { useState } from 'react';

export default function AddBook({ apiBase, token }) {
  const [form, setForm] = useState({ title:'', author:'', description:'', year:'' });
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch(`${apiBase}/books`, {
        method: 'POST',
        headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...form, year: form.year ? parseInt(form.year,10) : undefined })
      });
      const data = await res.json();
      if (!res.ok) setMsg(data.message || 'Error adding book');
      else {
        setMsg('Book added');
        setForm({ title:'', author:'', description:'', year:'' });
      }
    } catch (err) {
      setMsg('Server error');
    }
  };

  return (
    <form onSubmit={submit}>
      <div><input required placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /></div>
      <div><input placeholder="Author" value={form.author} onChange={e=>setForm({...form, author:e.target.value})} /></div>
      <div><input placeholder="Year" value={form.year} onChange={e=>setForm({...form, year:e.target.value})} /></div>
      <div><textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /></div>
      <div style={{ marginTop:10 }}><button type="submit">Add Book</button></div>
      {msg && <div style={{ marginTop:8 }}>{msg}</div>}
    </form>
  );
}
