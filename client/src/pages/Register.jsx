import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { api, errorMessage } from '../lib/api';
import { inputCls } from '../lib/ui';
import AuthLayout from '../components/AuthLayout';

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const register = useMutation({
    mutationFn: () => api.post('/auth/register', form),
    onSuccess: (res) => {
      localStorage.setItem('eventrelay_token', res.data.token);
      nav('/dashboard');
    },
    onError: (e) => setErr(errorMessage(e)),
  });
  return (
    <AuthLayout title="Create your account" subtitle="Start delivering webhooks reliably in minutes.">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          register.mutate();
        }}
      >
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-slate-700">Name</label>
          <input
            className={inputCls}
            placeholder="Ada Lovelace"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-slate-700">Email</label>
          <input
            className={inputCls}
            placeholder="you@company.com"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-slate-700">Password</label>
          <input
            className={inputCls}
            placeholder="Min 8 characters"
            type="password"
            required
            minLength={8}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        {err && (
          <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {err}
          </p>
        )}
        <button
          className="h-10 w-full rounded-md bg-orange-600 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-60"
          disabled={register.isPending}
        >
          {register.isPending ? 'Creating account…' : 'Sign up'}
        </button>
        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link className="font-medium text-orange-700 hover:underline" to="/login">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
