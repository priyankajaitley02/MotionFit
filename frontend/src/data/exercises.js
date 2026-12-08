export const regions = [
  { id: 'trunk-back', name: 'Trunk / Back', description: 'Mobility and stability protocols for the spine and core.', protocols: ['Flexion', 'Extension', 'Lateral Flexion', 'Rotation', 'Seated Postural Stability'] },
  { id: 'shoulder', name: 'Shoulder', description: 'Upper-limb elevation and controlled range protocols.', protocols: ['Flexion', 'Abduction', 'Extension', 'Repeated Elevation'] },
  { id: 'elbow', name: 'Elbow', description: 'Flexion, extension and isometric elbow assessment.', protocols: ['Flexion', 'Extension', 'Repetitive Flexion-Extension', 'Isometric Hold'] },
  { id: 'wrist', name: 'Wrist', description: 'Movement protocols for wrist mobility and control.', protocols: ['Flexion', 'Extension', 'Radial Deviation', 'Ulnar Deviation', 'Repetitive Movement'] },
  { id: 'knee', name: 'Knee', description: 'Lower-limb flexion, extension and transfer protocols.', protocols: ['Flexion', 'Extension', 'Seated Leg Extension', 'Repetitions', 'Sit-to-Stand'] },
  { id: 'ankle', name: 'Ankle', description: 'Range and directional control protocols for the ankle.', protocols: ['Dorsiflexion', 'Plantarflexion', 'Inversion', 'Eversion', 'Repetitions'] }
];

export const regionName = (id) => regions.find((item) => item.id === id)?.name || id;
export const exerciseSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
