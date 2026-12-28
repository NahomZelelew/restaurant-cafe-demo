import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@demo.com' && password === 'password123') {
      localStorage.setItem('admin_token', 'demo-token');
      navigate('/admin');
    } else {
      setError('Invalid credentials. Use admin@demo.com / password123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-cream">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-serif text-coffee">Admin login</h1>
          <p className="text-coffee/60 text-sm">Gebeta House management</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-cream border border-latte rounded-[24px] p-8 space-y-6">
          {error && (
            <div className="bg-berbere/10 text-berbere p-4 rounded-xl text-sm font-medium border border-berbere/20">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-coffee/40">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-bold text-coffee/40">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-cocoa text-cream py-4 rounded-full font-bold text-lg hover:bg-cocoa/90 transition-colors"
          >
            Sign in
          </button>
        </form>

        <div className="bg-latte/30 rounded-xl p-4 text-center text-sm text-coffee/60">
          Demo credentials: <span className="font-bold">admin@demo.com</span> / <span className="font-bold">password123</span>
        </div>
      </div>
    </div>
  );
}
