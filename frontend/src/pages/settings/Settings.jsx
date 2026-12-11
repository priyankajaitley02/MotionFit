import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [preferences, setPreferences] = useState({ assessmentReminders: true, progressUpdates: true });
  useEffect(() => { if (user?.notificationPreferences) setPreferences(user.notificationPreferences); }, [user]);

  const savePassword = async (event) => {
    event.preventDefault();
    try { await api.put('/profile', { password }); setPassword(''); toast.success('Password changed'); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to change password'); }
  };
  const savePreferences = async () => {
    try {
      const { data } = await api.put('/profile', { notificationPreferences: preferences });
      setUser(data); toast.success('Preferences saved');
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to save preferences'); }
  };
  const handleLogout = async () => { await logout(); navigate('/login'); };

  return (
    <div>
      <div className="page-heading"><div><span className="eyebrow">Account controls</span><h1>Settings</h1><p>Manage security and notification preferences.</p></div></div>
      <div className="settings-grid"><form className="panel settings-section" onSubmit={savePassword}><h2>Change password</h2><p>Choose a strong password with at least 8 characters.</p><label>New password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength="8" required /></label><button className="secondary-button">Update password</button></form><section className="panel settings-section"><h2>Notifications</h2><p>Select the updates you want to receive.</p><label className="toggle-row"><span><strong>Movement session reminders</strong><small>Remind me about planned movement sessions</small></span><input type="checkbox" checked={preferences.assessmentReminders} onChange={(e) => setPreferences({ ...preferences, assessmentReminders: e.target.checked })} /></label><label className="toggle-row"><span><strong>Progress updates</strong><small>Activity summaries and saved session updates</small></span><input type="checkbox" checked={preferences.progressUpdates} onChange={(e) => setPreferences({ ...preferences, progressUpdates: e.target.checked })} /></label><button className="secondary-button" onClick={savePreferences} type="button">Save preferences</button></section><section className="panel settings-section logout-section"><h2>Session</h2><p>Sign out from this MOTIONFIT workspace.</p><button className="danger-button" onClick={handleLogout}>Logout</button></section></div>
    </div>
  );
}
