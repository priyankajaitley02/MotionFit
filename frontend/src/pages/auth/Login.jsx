import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState({ email: '', password: '', remember: false });
  if (user) return <Navigate to="/home" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(values);
      toast.success('Welcome back');
      navigate('/home');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand"><div className="brand-mark"><Activity /></div><div><strong>MOTIONFIT</strong><small>MOVE BETTER. MEASURE PROGRESS.</small></div></div>
        <div className="motion-illustration">
          <div className="joint joint-shoulder"></div><div className="joint joint-elbow"></div><div className="joint joint-hip"></div>
          <div className="motion-line line-one"></div><div className="motion-line line-two"></div>
          <div className="human-body"><div className="head"></div><div className="torso"></div><div className="leg leg-left"></div><div className="leg leg-right"></div><div className="arm arm-left"></div><div className="arm arm-right"></div></div>
        </div>
        <div className="auth-quote"><strong>Move Better.</strong><span>Measure the progress that matters.</span></div>
      </section>
      <section className="auth-form-panel">
        <form className="auth-form" onSubmit={submit}>
          <div className="mobile-auth-brand"><Activity /> MOTIONFIT</div>
          <h1>Welcome back</h1>
          <p>Sign in to continue to your movement workspace.</p>
          <label>Email address<input type="email" required value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="name@example.com" /></label>
          <label>Password<div className="password-field"><input type={show ? 'text' : 'password'} required value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="Enter your password" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff /> : <Eye />}</button></div></label>
          <div className="form-options"><label className="check-label"><input type="checkbox" checked={values.remember} onChange={(e) => setValues({ ...values, remember: e.target.checked })} />Remember me</label><Link to="/forgot-password" onClick={(e) => e.preventDefault()}>Forgot password?</Link></div>
          <button className="primary-button" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'}</button>
          <p className="auth-switch">New to MOTIONFIT? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </main>
  );
}
