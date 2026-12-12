const paths = {
  close: 'M6 6l12 12M18 6 6 18',
  open: 'M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5',
  down: 'M6 9l6 6 6-6',
  panel: 'M3 4h18v16H3zM14 4v16M17 8h1m-1 3h1',
  book: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  cv: 'M14 2H5v20h14V7l-5-5v6h5M8 12h8M8 16h6',
  scholar: 'M1 9l11-5 11 5-11 5L1 9zm4 2v6q7 5 14 0v-6M22 10v7',
  github: 'M9 22v-4c-3 1-4-1-5-2m11 6v-4c0-1-.2-1.5-.8-2 3-.3 6.8-1.4 6.8-7 0-1.4-.5-2.6-1.5-3.5.3-1 .3-2.4-.2-3.5-1.5 0-3.2 1-4 1.6a13 13 0 0 0-6.6 0C7.9 3 6.2 2 4.7 2c-.5 1.1-.5 2.5-.2 3.5A4.8 4.8 0 0 0 3 9c0 5.6 3.8 6.7 6.8 7-.6.5-.8 1-.8 2',
  mail: 'M2 5h20v14H2zM2 6l10 7L22 6',
  check: 'M4 12l5 5L20 6',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon: 'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
  pointer: 'M4 3l6 17 2-7 7-2L4 3zm9 11 6 6',
}

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
