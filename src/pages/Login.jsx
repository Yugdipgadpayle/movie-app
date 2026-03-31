import { useState } from 'react';
import { auth } from '../firebase/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (type) => {
    setError('');
    setLoading(true);
    try {
      if (type === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", "").replace(/\(auth.*\)\.?/, ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-orb orb1" />
        <div className="login-orb orb2" />
        <div className="login-orb orb3" />
      </div>

      <div className="login-card">
        <div className="login-logo">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="8" fill="#dc2626"/>
            <path d="M8 5l8 7-8 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>CineAI</span>
        </div>

        <h2 className="login-heading">
          {isLogin ? "Welcome back" : "Join CineAI"}
        </h2>
        <p className="login-sub">
          {isLogin ? "Sign in to your account to continue" : "Create your account to start exploring"}
        </p>

        {error && <div className="error-box">{error}</div>}

        <div className="login-fields">
          <div className="field-group">
            <label className="field-label">Email</label>
            <input
              className="login-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              className="login-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          className="login-btn"
          onClick={() => handleAuth(isLogin ? 'login' : 'signup')}
          disabled={loading}
        >
          {loading ? <span className="btn-spinner white" /> : isLogin ? "Sign In" : "Create Account"}
        </button>

        <p className="login-toggle">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button className="toggle-link" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? " Sign up" : " Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;