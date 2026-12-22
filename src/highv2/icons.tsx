/** 도구줄 그림. 기술·가정 칠판(40_기술가정-교과서)과 같은 모양을 쓴다 */
const I = {
  hand: "M8 12V5a2 2 0 0 1 4 0v5m0-6a2 2 0 0 1 4 0v7m0-5a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7c-4 0-5-2-9-8a2 2 0 0 1 4-2",
  pen: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4", mark: "M9 14l7-10l5 4l-8 9zM9 14l4 3l-3 3H5zM3 22h18", erase: "M8 20l-5-5L14 4l7 7l-9 9zM8 10l7 7M8 20h13", undo: "M9 5L4 10l5 5M4 10h10a6 6 0 0 1 0 12h-3",
  clear: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6", cover: "M3 4h18v7H3zM3 15h18M3 20h18", pick: "M4 4h16v16H4zM8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01",
  book: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1c3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14", full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", memo: "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3", reset: "M5 12a7 7 0 1 0 2-5M4 4v5h5",
  board: "M3 4h18v12H3zM8 21l4-5l4 5", print: "M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z", info: "M12 3a9 9 0 1 0 .01 0zM12 11v6M12 7.5h.01", people: "M9 5a3 3 0 1 0 .01 0zM3 20c0-5 2-7 6-7s6 2 6 7M16 5.500a3 3 0 0 1 0 5.500M17 13.500c3 .5 4 2.500 4 6.500", home: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z", old: "M12 3a9 9 0 1 0 .01 0zM12 7v5l3 2",
};
export type IconName = keyof typeof I;
export const Icon = ({ n }: { n: IconName }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={I[n]} /></svg>;
