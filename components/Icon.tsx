// Line icons on a 20 by 20 grid. They sit beside a label, so screen readers skip them.
const paths = {
  person: "M10 9.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5ZM3.5 17c.6-3 3-4.75 6.5-4.75S15.9 14 16.5 17",
  people: "M7.5 9.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2 16.25c.5-2.6 2.5-4 5.5-4s5 1.4 5.5 4M13 4a2.75 2.75 0 0 1 0 5.1M15 12.6c1.7.5 2.7 1.7 3 3.65",
  hourglass: "M5 3h10M5 17h10M6.25 3v2.5c0 2 3.75 3 3.75 4.5s-3.75 2.5-3.75 4.5V17M13.75 3v2.5c0 2-3.75 3-3.75 4.5s3.75 2.5 3.75 4.5V17",
  figma: "M10 2.5H7.5a2.5 2.5 0 0 0 0 5H10v-5ZM10 2.5h2.5a2.5 2.5 0 0 1 0 5H10v-5ZM10 7.5H7.5a2.5 2.5 0 0 0 0 5H10v-5ZM12.5 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM10 12.5H7.5a2.5 2.5 0 1 0 2.5 2.5v-2.5Z",
  talk: "M3 4h14v9.5H9L5.5 16.5v-3H3V4ZM6.5 7.5h7M6.5 10h4.5",
  screen: "M2.5 3.5h15v10h-15v-10ZM7 17h6M10 13.5V17",
  flask: "M8 2.75h4M8.75 2.75V8l-4.9 7.6a1 1 0 0 0 .85 1.5h10.6a1 1 0 0 0 .85-1.5L11.25 8V2.75M6.25 12.25h7.5",
  layers: "M10 3 2.75 7 10 11l7.25-4L10 3ZM3 10.75 10 14.5l7-3.75M3 14l7 3.5 7-3.5",
  clock: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM10 6v4.25L12.75 12",
  calendar: "M3 4.5h14V17H3V4.5ZM3 8.25h14M6.75 2.75V6M13.25 2.75V6M7.5 12.75l1.75 1.75 3.25-3.5",
  grid: "M3 3h6v7H3V3ZM11.5 3H17v4h-5.5V3ZM11.5 9.5H17V17h-5.5V9.5ZM3 12.5h6V17H3v-4.5Z",
  lock: "M4 9h12v8H4V9ZM6.5 9V6.5a3.5 3.5 0 0 1 7 0V9M10 12.25v1.75",
  check: "M4 10.5l4 4 8-9",
  cross: "M5 5l10 10M15 5 5 15",
  scale: "M10 3v14M6 17h8M4 6h12M4 6l-2 5.5h4L4 6ZM16 6l-2 5.5h4L16 6Z",
  drop: "M10 2.75c3 3.5 5 6 5 8.75a5 5 0 0 1-10 0c0-2.75 2-5.25 5-8.75Z",
  cursor: "M4.5 3.5l11.5 5-4.75 1.75L9.5 15 4.5 3.5ZM12 12.5l4 4",
  flag: "M5 17.5v-14M5 4h10.5l-2.25 3.5L15.5 11H5",
  bulb: "M7.5 14c0-1.5-2.75-2.75-2.75-6a5.25 5.25 0 0 1 10.5 0c0 3.25-2.75 4.5-2.75 6h-5ZM8 17h4",
  limit: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM5.25 5.25l9.5 9.5",
  expand: "M12 3h5v5M17 3l-5.5 5.5M8 17H3v-5M3 17l5.5-5.5",
};

export type IconName = keyof typeof paths;

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
);
