const PATHS = {
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4.5 4.5",
  arrow: "M4 12h15M13 6l6 6-6 6",
  calendar: "M7 3v3M17 3v3M4 8.5h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8.5 14l2.5 2.5 4.5-4.5",
  chat: "M4 5h16v11H10l-5 4v-4H4V5ZM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01",
  shield: "M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6l7-3ZM8.8 12l2.2 2.2 4.2-4.4",
  file: "M7 3h7l4 4v14H7V3ZM14 3v4h4M10 12h5M10 16h5",
  car: "M5 16v2M19 16v2M4 16h16v-4l-2-5H6l-2 5v4ZM4 12h16M7.5 14h.01M16.5 14h.01",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3.5 2",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4.5v5M8 14.5v5",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  exit: "M10 4H5v16h5M14 8l4 4-4 4M18 12H9",
};

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
