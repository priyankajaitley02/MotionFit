import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';
import AppLayout from './components/navigation/AppLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/dashboard/Home';
import ExerciseLibrary from './pages/exercises/ExerciseLibrary';
import RegionExercises from './pages/exercises/RegionExercises';
import ExerciseDetail from './pages/exercises/ExerciseDetail';
import AssessmentWorkflow from './pages/assessments/AssessmentWorkflow';
import AssessmentSummary from './pages/assessments/AssessmentSummary';
import Progress from './pages/progress/Progress';
import History from './pages/history/History';
import Profile from './pages/profile/Profile';
import Settings from './pages/settings/Settings';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/exercises" element={<ExerciseLibrary />} />
          <Route path="/exercises/:region" element={<RegionExercises />} />
          <Route path="/exercises/:region/:exerciseId" element={<ExerciseDetail />} />
          <Route path="/assessment/:exerciseId" element={<AssessmentWorkflow />} />
          <Route path="/assessment-summary/:sessionId" element={<AssessmentSummary />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
