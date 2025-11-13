// frontend/src/components/Login.js
import React, { useState } from 'react';

export default function Login({ apiBase, onLogin }) {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.message || 'Login failed');
      } else {
        onLogin(data.user, data.token);
      }
    } catch (err) {
      setMsg('Server error');
    }
  };

  return (
    <form onSubmit={submit}>
      <div><input required placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
      <div><input required type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
      <div style={{ marginTop:10 }}>
        <button type="submit">Login</button>
      </div>
      {msg && <div style={{ marginTop:8 }}>{msg}</div>}
    </form>
  );
}
