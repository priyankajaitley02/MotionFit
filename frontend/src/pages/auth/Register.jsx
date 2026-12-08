import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  if (user) return <Navigate to="/home" replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (values.password !== values.confirmPassword) return toast.error('Passwords do not match');
    if (values.password.length < 8) return toast.error('Password must be at least 8 characters');
    try {
      await register(values);
      toast.success('Account created');
      navigate('/home');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create account');
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand"><div className="brand-mark"><Activity /></div><div><strong>MOTIONFIT</strong><small>MOVE BETTER. MEASURE PROGRESS.</small></div></div>
        <div className="motion-illustration"><div className="human-body"><div className="head"></div><div className="torso"></div><div className="leg leg-left"></div><div className="leg leg-right"></div><div className="arm arm-left"></div><div className="arm arm-right"></div></div></div>
        <div className="auth-quote"><strong>Start with movement.</strong><span>Build a clearer rehabilitation baseline.</span></div>
      </section>
      <section className="auth-form-panel">
        <form className="auth-form" onSubmit={submit}>
          <h1>Create your account</h1><p>Set up your personal MOTIONFIT workspace.</p>
          <label>Full name<input required minLength="2" value={values.fullName} onChange={(e) => setValues({ ...values, fullName: e.target.value })} placeholder="Alex Morgan" /></label>
          <label>Email address<input type="email" required value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="name@example.com" /></label>
          <label>Password<div className="password-field"><input type={show ? 'text' : 'password'} required minLength="8" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
          <label>Confirm password<input type={show ? 'text' : 'password'} required value={values.confirmPassword} onChange={(e) => setValues({ ...values, confirmPassword: e.target.value })} placeholder="Re-enter password" /></label>
          <div className="password-guidance">Use at least 8 characters.</div>
          <button className="primary-button">Create account</button>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </form>
      </section>
    </main>
  );
}
