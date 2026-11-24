// 이미지 파일을 public/assets에 추가하고 이 경로를 수정하세요.
export const projects = [
  {
    title: "Flare Stave",
    type: "Logo system",
    category: "Branding",
    image: "/assets/work/flare-stave.jpg",
  },
  {
    title: "Sound of Beginnings",
    type: "Poster",
    category: "Graphic",
    image: "/assets/work/sound-of-beginnings.jpg",
  },
  {
    title: "Note by Note",
    type: "Feed system",
    category: "Content",
    image: "/assets/work/note-by-note.jpg",
  },
  {
    title: "Construction Grid",
    type: "Reels · Motion",
    category: "Motion",
    image: "/assets/work/construction-grid.jpg",
  },
  {
    title: "[Client] Package",
    type: "Package design",
    category: "Branding",
    image: "/assets/work/package.jpg",
  },
  {
    title: "[Client] Detail page",
    type: "Web design",
    category: "Web",
    image: "/assets/work/detail-page.jpg",
  },
];
export const goods = [
  {
    title: "Water Bottle",
    ko: "물병",
    image: "/assets/goods/water-bottle.png",
  },
  { title: "Notebook", ko: "노트", image: "/assets/goods/notebook.png" },
  { title: "T-shirt", ko: "티셔츠", image: "/assets/goods/t-shirt.png" },
];
export const number = (i) => String(i + 1).padStart(2, "0");
