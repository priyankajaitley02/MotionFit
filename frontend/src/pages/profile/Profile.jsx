import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  useEffect(() => {
    if (user) { setFullName(user.fullName || ''); setEmail(user.email || ''); }
  }, [user]);
  const save = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.put('/profile', { fullName });
      setUser(data);
      toast.success('Profile updated');
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to update profile'); }
  };
  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">Account information</span><h1>My Profile</h1><p>Manage your personal MOTIONFIT details.</p></div></div>
      <div className="profile-layout"><aside className="profile-card"><div className="large-avatar">{user?.fullName?.charAt(0) || 'U'}</div><h2>{user?.fullName}</h2><p>{email}</p></aside><form className="profile-form panel" onSubmit={save}><div className="panel-heading"><h2>Profile details</h2></div><label>Full name<input value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength="2" /></label><label>Email address<input value={email} disabled /><small>Email changes are not permitted in this workspace.</small></label><label>Account created<input value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'} disabled /></label><button className="primary-button">Save changes</button></form></div>
    </div>
  );
}
