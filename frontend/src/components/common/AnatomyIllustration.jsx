const illustrations = {
  'trunk-back': (
    <>
      <path d="M151 46c-18 17-28 37-30 61l-7 54c-2 17 10 30 27 30h58c17 0 29-13 27-30l-7-54c-2-24-12-44-30-61" />
      <path d="M153 55c-15 17-20 38-17 63l5 53m46-116c15 17 20 38 17 63l-5 53" />
      <path d="M170 58v112" className="anatomy-bone" />
      <path d="M152 79c11 7 25 7 36 0m-39 17c13 7 29 7 42 0m-43 18c13 7 31 7 44 0m-42 18c12 6 28 6 40 0m-37 18c10 5 24 5 34 0" />
      <path d="M115 73 91 112m129-39 24 39" />
    </>
  ),
  shoulder: (
    <>
      <path d="M101 68c17-17 39-25 66-25s49 8 66 25l22 33-25 22-18-22-3 93H131l-3-93-18 22-25-22z" />
      <path d="m125 79 30 10 15-6 15 6 30-10m-45 4v36" />
      <path d="M170 119c-4 18-3 37 2 56l10 36" className="anatomy-bone" />
      <path d="M170 123c-14-12-29-12-43-4m48-1c14-12 29-12 43-4" />
      <circle cx="170" cy="121" r="13" className="anatomy-joint" />
    </>
  ),
  elbow: (
    <>
      <path d="M115 43c22 9 36 24 44 46l12 39" className="anatomy-bone" />
      <path d="M225 43c-22 9-36 24-44 46l-12 39" />
      <path d="m170 128-7 42c-3 18-2 35 4 52m8-94 18 42c7 16 11 31 10 48" className="anatomy-bone" />
      <path d="M117 42c18-12 37-18 53-18s35 6 53 18" />
      <circle cx="170" cy="128" r="17" className="anatomy-joint" />
      <path d="M170 128a35 35 0 0 1 32 21" className="anatomy-motion" />
    </>
  ),
  wrist: (
    <>
      <path d="m137 34 12 86m42-86-12 86" className="anatomy-bone" />
      <path d="m149 119-3 16m33-16 3 16" />
      <path d="M146 135c-14 3-20 12-18 25l5 31c2 10 8 15 17 12l18-6 18 6c9 3 15-2 17-12l5-31c2-13-4-22-18-25z" />
      <path d="m148 139 8 12m14-12v13m14-13-8 12m-27 18-1 23m18-22v25m18-25 1 22" />
      <circle cx="170" cy="133" r="12" className="anatomy-joint" />
    </>
  ),
  knee: (
    <>
      <path d="M148 29c-4 28 1 54 11 77m32-77c4 28-1 54-11 77" className="anatomy-bone" />
      <path d="M151 129c-7 25-8 54-2 91m40-91c7 25 8 54 2 91" className="anatomy-bone" />
      <path d="M142 109c12-10 44-10 56 0l-4 35c-13 9-35 9-48 0z" />
      <path d="M151 220h-13m51 0h13" />
      <ellipse cx="170" cy="126" rx="23" ry="29" className="anatomy-joint" />
      <path d="M170 91v-20" className="anatomy-motion" />
    </>
  ),
  ankle: (
    <>
      <path d="M146 31c-2 31 4 63 17 91m31-91c2 31-4 63-17 91" className="anatomy-bone" />
      <path d="m163 119-4 30m18-30 5 30" />
      <path d="M159 149c-20 2-31 13-38 30l-13 29c-4 10 3 18 15 18h91c12 0 19-8 15-18l-13-29c-7-17-18-28-38-30" />
      <path d="m148 166-17 36m36-48v52m22-40 17 36" />
      <circle cx="170" cy="148" r="15" className="anatomy-joint" />
      <path d="M170 110a40 40 0 0 1 35 20" className="anatomy-motion" />
    </>
  )
};

export default function AnatomyIllustration({ region, className = '' }) {
  const name = region.replace('-', ' ');

  return (
    <div className={`anatomy-illustration ${className}`} role="img" aria-label={`${name} movement illustration`}>
      <svg viewBox="0 0 340 240" aria-hidden="true" focusable="false">
        <circle className="anatomy-orbit" cx="170" cy="120" r="88" />
        <circle className="anatomy-orbit anatomy-orbit-inner" cx="170" cy="120" r="66" />
        <g className="anatomy-drawing" strokeLinecap="round" strokeLinejoin="round">
          {illustrations[region] || illustrations['trunk-back']}
        </g>
        <circle className="anatomy-anchor" cx="170" cy="120" r="3" />
      </svg>
    </div>
  );
}
