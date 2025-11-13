// frontend/src/components/Register.js
import React, { useState } from 'react';

export default function Register({ apiBase }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'user' });
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch(`${apiBase}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) setMsg(data.message || 'Error');
      else setMsg('Registered successfully. Now login.');
    } catch (err) {
      setMsg('Server error');
    }
  };

  return (
    <form onSubmit={submit}>
      <div><input required placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></div>
      <div><input required placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
      <div><input required type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
      <div>
        <label>
          Role:
          <select value={form.role} onChange={e=>setForm({...form, role: e.target.value})}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </div>
      <div style={{ marginTop:10 }}>
        <button type="submit">Register</button>
      </div>
      {msg && <div style={{ marginTop: 8 }}>{msg}</div>}
    </form>
  );
}
