export const regions = [
  {
    id: 'trunk-back',
    name: 'Trunk / Back',
    description: 'Explore comfortable movement through your spine and core.',
    movementSlug: 'trunk-back-flexion',
    joint: 'Spine',
    jointDescription: 'Trunk and spinal movement'
  },
  {
    id: 'shoulder',
    name: 'Shoulder',
    description: 'Explore controlled movement of the shoulder and upper arm.',
    movementSlug: 'shoulder-flexion',
    joint: 'Shoulder joint',
    jointDescription: 'Shoulder and upper-arm movement'
  },
  {
    id: 'elbow',
    name: 'Elbow',
    description: 'Explore comfortable bending and straightening of the arm.',
    movementSlug: 'elbow-flexion',
    joint: 'Elbow joint',
    jointDescription: 'Upper arm and forearm movement'
  },
  {
    id: 'wrist',
    name: 'Wrist',
    description: 'Explore controlled movement of your wrist and hand.',
    movementSlug: 'wrist-flexion',
    joint: 'Wrist joint',
    jointDescription: 'Forearm, wrist and hand movement'
  },
  {
    id: 'knee',
    name: 'Knee',
    description: 'Explore comfortable movement of the knee and lower leg.',
    movementSlug: 'knee-flexion',
    joint: 'Knee joint',
    jointDescription: 'Thigh and lower-leg movement'
  },
  {
    id: 'ankle',
    name: 'Ankle',
    description: 'Explore controlled movement of your ankle and foot.',
    movementSlug: 'ankle-dorsiflexion',
    joint: 'Ankle joint',
    jointDescription: 'Lower leg and foot movement'
  }
];

export const regionName = (id) => regions.find((item) => item.id === id)?.name || id;
export const exerciseSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const regionDetails = (id) => regions.find((item) => item.id === id);

export const formatSessionStatus = (status) => (
  status === 'Completed (workflow only)' ? 'Completed' : status
);
