const exercises = [
  ['trunk-back', 'Flexion', 'controlled forward trunk flexion'],
  ['trunk-back', 'Extension', 'controlled backward trunk extension'],
  ['trunk-back', 'Lateral Flexion', 'sideways trunk movement'],
  ['trunk-back', 'Rotation', 'controlled trunk rotation'],
  ['trunk-back', 'Seated Postural Stability', 'seated postural stability'],
  ['shoulder', 'Flexion', 'forward shoulder flexion'],
  ['shoulder', 'Abduction', 'sideways shoulder abduction'],
  ['shoulder', 'Extension', 'backward shoulder extension'],
  ['shoulder', 'Repeated Elevation', 'repeated shoulder elevation'],
  ['elbow', 'Flexion', 'elbow flexion'],
  ['elbow', 'Extension', 'elbow extension'],
  ['elbow', 'Repetitive Flexion-Extension', 'repetitive elbow flexion and extension'],
  ['elbow', 'Isometric Hold', 'static elbow isometric hold'],
  ['wrist', 'Flexion', 'wrist flexion'],
  ['wrist', 'Extension', 'wrist extension'],
  ['wrist', 'Radial Deviation', 'radial wrist deviation'],
  ['wrist', 'Ulnar Deviation', 'ulnar wrist deviation'],
  ['wrist', 'Repetitive Movement', 'repetitive wrist movement'],
  ['knee', 'Flexion', 'knee flexion'],
  ['knee', 'Extension', 'knee extension'],
  ['knee', 'Seated Leg Extension', 'seated leg extension'],
  ['knee', 'Repetitions', 'repeated knee movement'],
  ['knee', 'Sit-to-Stand', 'sit-to-stand transfer'],
  ['ankle', 'Dorsiflexion', 'ankle dorsiflexion'],
  ['ankle', 'Plantarflexion', 'ankle plantarflexion'],
  ['ankle', 'Inversion', 'ankle inversion'],
  ['ankle', 'Eversion', 'ankle eversion'],
  ['ankle', 'Repetitions', 'repeated ankle movement']
];

module.exports = exercises.map(([bodyRegion, name, movement]) => ({
  name,
  slug: `${bodyRegion}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  bodyRegion,
  description: `A guided ${movement} movement-assessment protocol.`,
  purpose: `Observe and record controlled ${movement} while maintaining safe and comfortable technique.`,
  startingPosition: 'Begin in a relaxed, supported position as shown in the assessment preparation screen.',
  instructions: [
    'Keep the target joint aligned and move only through a comfortable range.',
    'Follow the guided pace and stop if you feel pain or unusual discomfort.',
    'Return smoothly to the starting position between repetitions.'
  ],
  sensorPlacement: bodyRegion === 'elbow'
    ? ['Place the primary IMU on the upper arm.', 'Place the secondary IMU on the forearm.']
    : bodyRegion === 'knee'
      ? ['Place the primary IMU on the thigh.', 'Place the secondary IMU on the lower leg.']
      : ['Place the primary wearable module on the proximal segment.', 'Place the secondary wearable module on the distal segment when required.'],
  safetyInformation: [
    'Stop immediately if there is pain, dizziness or instability.',
    'Use a stable surface or supervision for standing movements.',
    'This software is not a substitute for a clinician\'s advice.'
  ],
  estimatedDurationMinutes: 5,
  active: true
}));

