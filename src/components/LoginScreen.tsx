import React, { useState } from 'react';
import { login } from '../lib/api';

// Misma contraseña que /admin de la web (ADMIN_PASSWORD en Vercel).
export const LoginScreen: React.FC<{ onLogin: () => void; notice?: string }> = ({ onLogin, notice }) => {
  const [pwd, setPwd] = useState('');
  const [err, setErr] = useState(notice || '');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwd) return;
    setBusy(true);
    setErr('');
    try {
      if (await login(pwd)) onLogin();
      else {
        setErr('Contraseña incorrecta');
        setPwd('');
      }
    } catch (e: any) {
      setErr(e.message || 'Error de conexión');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0e131f] p-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-[#161b28] border border-[#222C40] rounded-2xl p-8 space-y-4">
        <div>
          <div className="font-display-brand text-[22px] font-bold text-[#dee2f3]">Bendito Lab</div>
          <div className="text-[12px] text-[#9EABC0] mt-1">Editor visual de benditolab.com</div>
        </div>
        <input
          type="password"
          autoFocus
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Contraseña del admin"
          className="w-full bg-[#090e1a] border border-[#222C40] rounded-lg px-3 py-2.5 text-[14px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef]"
        />
        <button
          type="submit"
          disabled={busy || !pwd}
          className="w-full py-2.5 bg-[#ea6949] hover:bg-[#d85838] disabled:opacity-50 text-white font-semibold text-[14px] rounded-lg"
        >
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
        {err && <div className="text-[12px] text-[#F87171]">{err}</div>}
      </form>
    </div>
  );
};
