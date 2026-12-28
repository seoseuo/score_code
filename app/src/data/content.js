import catalog from "./projects.json";
import { projectDetails } from "./projectDetails";

const assets = import.meta.glob("../assets/works/**/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

const allProjects = catalog.map((project) => {
  const details = projectDetails[project.title];
  const images = project.images.map((image) => ({
    ...image,
    src: assets[`../assets/works/${image.file}`],
  }));
  return {
    ...project,
    ...details,
    id: project.title,
    title: project.name,
    paragraphs: project.description
      ? project.description.split(/\n+/)
      : (details?.paragraphs ?? []),
    images,
    image: images[0].src,
  };
});

// "visible": "N" hides a work everywhere. Its images still load, because the
// PAGE entries also hold the artwork used to build those pages.
export const projects = allProjects.filter(
  (project) => project.visible !== "N",
);
// "link": "N" lists a work without letting a click open it.
export const isLinked = (project) => project.link !== "N";
const isVisible = ({ project }) => projects.includes(project);

const byId = Object.fromEntries(
  allProjects.map((project) => [project.id, project]),
);
const homeImages = byId.Home.images;
const workImages = byId.Work.images;
const archiveImages = byId.Archive.images;

export const homeArtworks = [
  [byId.ScrubDaddy, homeImages[5], "Package · POP display"],
  [byId.SeoulSpringFestival, homeImages[2], "Key visual · Poster"],
  [byId.VaxineDaelimChanggo, homeImages[0], "Key visual · Exhibition poster"],
  [byId.AirstarAvenue, homeImages[1], "Key visual · Banner design"],
  [byId.SLEEKGLOW, homeImages[3], "Brand identity · Art direction"],
  [byId.DesignElgar, homeImages[4], "Brand identity · Art direction"],
]
  // The home page keeps its own 01–06 numbering.
  .map(([project, image, type], index) => ({
    project,
    src: image.src,
    title: project.name,
    type,
    slot: index + 1,
  }))
  .filter(isVisible);

// The Work stack, front card first. projects.json names the work behind each card.
export const workCards = workImages
  .filter((image) => image.project)
  .map((image) => ({ ...byId[image.project], image: image.src }))
  .filter((card) => projects.some((project) => project.id === card.id));

// The wheel uses a different crop for each print, including repeated projects.
const archiveOrder = [
  "SeoulSpringFestival",
  "AirstarAvenue",
  "VAXINE",
  "ArirangGutgeori",
  "VAXINE",
  "VAXINE",
  "VaxineDaelimChanggo",
  "ScrubDaddy",
  "VaxineDaelimChanggo",
  "GoingSeventeen",
  "VAXINE",
  "VAXINE",
  "SLEEKGLOW",
  "DesignElgar",
  "DesignElgar",
  "SLEEKGLOW",
  "ScrubDaddy",
  "GoingSeventeen",
  "DesignElgar",
  "AirstarAvenue",
  "SLEEKGLOW",
  "DesignElgar",
  "DesignElgar",
  "DesignElgar",
  "DesignElgar",
  "SLEEKGLOW",
  "DesignElgar",
  "SLEEKGLOW",
];

// Prints that take over a slot while the work it belongs to is hidden:
// slot index → [work, position in the Archive images].
const archiveStandIns = {
  9: ["SeoulSpringFestival", 29],
  17: ["ArirangGutgeori", 30],
};

export const archiveCards = archiveOrder
  .map((id, index) => {
    const card = { project: byId[id], src: archiveImages[index].src };
    if (isVisible(card) || !archiveStandIns[index]) return card;
    const [standInId, image] = archiveStandIns[index];
    return { project: byId[standInId], src: archiveImages[image].src };
  })
  .filter(isVisible);

export const goods = Array.from({ length: 4 }, (_, index) => ({
  id: index,
  title: "Water Bottle",
  ko: "물병",
  image: "/assets/goods/water-bottle.png",
}));
