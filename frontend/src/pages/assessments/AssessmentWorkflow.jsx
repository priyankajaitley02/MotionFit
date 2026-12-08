import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, HardDrive, MapPin, ShieldCheck } from 'lucide-react';
import api from '../../services/api';
import { regionName } from '../../data/exercises';

const stages = ['Preparation', 'Sensor placement', 'Calibration', 'Countdown', 'Recording', 'Completion'];

export default function AssessmentWorkflow() {
  const { exerciseId } = useParams();
  const navigate = useNavigate();
  const [exercise, setExercise] = useState(null);
  const [stage, setStage] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [seconds, setSeconds] = useState(0);
  const [assessmentId, setAssessmentId] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    api.get(`/exercises/${exerciseId}`).then(({ data }) => setExercise(data)).catch(() => setExercise(null));
  }, [exerciseId]);

  useEffect(() => {
    if (stage !== 3) return;
    if (countdown === 0) {
      setStage(4);
      setSeconds(0);
      return;
    }
    const timer = setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [stage, countdown]);

  useEffect(() => {
    if (stage !== 4) return;
    timerRef.current = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [stage]);

  const initiate = async () => {
    const { data } = await api.post('/assessments', {
      exercise: exercise._id,
      bodyRegion: exercise.bodyRegion,
      movementName: exercise.name,
      status: 'In Progress'
    });
    setAssessmentId(data._id);
    setStage(1);
  };

  const stopAssessment = async () => {
    clearInterval(timerRef.current);
    await api.patch(`/assessments/${assessmentId}`, {
      sessionDurationSeconds: seconds,
      status: 'Completed (workflow only)',
      measurements: {}
    });
    setStage(5);
  };

  if (!exercise) return <div className="state-card">Loading assessment setup...</div>;

  return (
    <div className="workflow">
      <div className="workflow-header"><div><span className="eyebrow">{regionName(exercise.bodyRegion)}</span><h1>{exercise.name}</h1></div><div className="stage-status">Stage {stage + 1} of {stages.length}</div></div>
      <div className="stage-track">{stages.map((item, index) => <div key={item} className={index <= stage ? 'stage-step active' : 'stage-step'}><span>{index < stage ? '✓' : index + 1}</span><small>{item}</small></div>)}</div>
      <div className="workflow-card">
        {stage === 0 && <Stage icon={<ShieldCheck />} title="Preparation" text={exercise.description}><div className="instruction-box"><strong>Starting position</strong><p>{exercise.startingPosition}</p></div><button className="primary-button" onClick={initiate}>Begin preparation</button></Stage>}
        {stage === 1 && <Stage icon={<MapPin />} title="Sensor placement" text="Connect hardware after placement. Sensor integration is not active in this software foundation.">{exercise.sensorPlacement.map((item) => <div className="placement-row" key={item}>{item}</div>)}<button className="primary-button" onClick={() => setStage(2)}>Placement complete</button></Stage>}
        {stage === 2 && <Stage icon={<ShieldCheck />} title="Calibration" text="Maintain the indicated starting position comfortably. Keep still until the countdown begins."><div className="hardware-note"><HardDrive /> Hardware connection status: <strong>Pending integration</strong></div><button className="primary-button" onClick={() => { setCountdown(3); setStage(3); }}>Start countdown</button></Stage>}
        {stage === 3 && <div className="countdown-stage"><span>Recording begins in</span><strong>{countdown}</strong></div>}
        {stage === 4 && <div className="recording-stage"><div className="recording-pulse"></div><span>Recording workflow</span><strong>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</strong><div className="hardware-note"><HardDrive /> Actual sensor readings unavailable — hardware integration pending</div><button className="danger-button" onClick={stopAssessment}>Stop assessment</button></div>}
        {stage === 5 && <div className="completion-stage"><CheckCircle2 /><h2>Workflow completed</h2><p>This session has been saved as <strong>Completed (workflow only)</strong>. No physical measurements or AI results were recorded.</p><button className="primary-button" onClick={() => navigate(`/assessment-summary/${assessmentId}`)}>View assessment summary</button></div>}
      </div>
    </div>
  );
}

function Stage({ icon, title, text, children }) {
  return <div className="workflow-stage"><div className="stage-icon">{icon}</div><h2>{title}</h2><p>{text}</p>{children}</div>;
}
