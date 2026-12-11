import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';
import AppLayout from './components/navigation/AppLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/dashboard/Home';
import ExerciseLibrary from './pages/exercises/ExerciseLibrary';
import RegionExercises from './pages/exercises/RegionExercises';
import ExerciseDetail from './pages/exercises/ExerciseDetail';
import AssessmentSummary from './pages/assessments/AssessmentSummary';
import MovementSession from './pages/exercises/MovementSession';
import Progress from './pages/progress/Progress';
import History from './pages/history/History';
import Profile from './pages/profile/Profile';
import Settings from './pages/settings/Settings';
import DoctorDirectory from './pages/consultations/DoctorDirectory';
import DoctorProfile from './pages/consultations/DoctorProfile';
import ConsultationRequestForm from './pages/consultations/ConsultationRequestForm';
import ConsultationRequests from './pages/consultations/ConsultationRequests';
import ConsultationConfirmation from './pages/consultations/ConsultationConfirmation';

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
          <Route path="/movement-session/:exerciseId" element={<MovementSession />} />
          <Route path="/movement-session-summary/:sessionId" element={<AssessmentSummary />} />
          <Route path="/assessment/:exerciseId" element={<LegacySessionRedirect />} />
          <Route path="/assessment-summary/:sessionId" element={<LegacySummaryRedirect />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/consult-doctor" element={<DoctorDirectory />} />
          <Route path="/consult-doctor/:doctorId" element={<DoctorProfile />} />
          <Route path="/consult-doctor/:doctorId/request" element={<ConsultationRequestForm />} />
          <Route path="/consultations" element={<ConsultationRequests />} />
          <Route path="/consultations/:requestId" element={<ConsultationConfirmation />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

function LegacySessionRedirect() {
  const { exerciseId } = useParams();
  return <Navigate to={`/movement-session/${exerciseId}`} replace />;
}

function LegacySummaryRedirect() {
  const { sessionId } = useParams();
  return <Navigate to={`/movement-session-summary/${sessionId}`} replace />;
}
