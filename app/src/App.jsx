import { useEffect, useState } from "react";
import Header from "./components/Header";
import { isLinked, projects, workCards } from "./data/content";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";
import { useBag } from "./hooks/useBag";
import { useMobileViewport } from "./hooks/useMobileViewport";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";
import ArchivePage from "./pages/ArchivePage";
// import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import BagPage from "./pages/BagPage";
import OrderPage from "./pages/OrderPage";

const pages = [
  "work",
  "project",
  "archive",
  // "services",
  "about",
  "bag",
  "order",
];

// The card and filter chosen on Work, remembered while other pages are open.
function useWorkView() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState("ALL");
  return { selected, setSelected, filter, setFilter };
}

export default function App() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(0);
  const [animate, setAnimate] = useState(true);
  const mobileViewport = useMobileViewport();
  const mobileWork = useWorkView();
  const desktopWork = useWorkView();
  useBackgroundMusic(page === "about" || page === "archive");
  const { bag, setBag, addToBag } = useBag();
  // State for Services, which is hidden for now.
  const [good, setGood] = useState(0);
  const [modal, setModal] = useState(false);
  const [color, setColor] = useState("Silver");

  useEffect(() => {
    const sync = () => {
      const [name, index] = window.location.hash.slice(1).split("/");
      setPage(pages.includes(name) ? name : "home");
      if (name === "project" && index) {
        const match = projects.findIndex((project) => project.id === index);
        const position = match >= 0 ? match : Number(index) - 1;
        if (
          Number.isInteger(position) &&
          position >= 0 &&
          position < projects.length
        )
          setSelected(position);
      }
      setModal(false);
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (!modal) return;
    const close = (event) => {
      if (event.key === "Escape") setModal(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [modal]);

  const goProject = (index) => {
    if (!isLinked(projects[index])) return;
    window.location.hash = `project/${projects[index].id}`;
  };
  const current = projects[selected];
  const changeProject = (direction) =>
    setSelected(
      (index) => (index + direction + projects.length) % projects.length,
    );

  return (
    <div className={`site page-${page}`}>
      <Header
        page={page}
        bag={bag.reduce((sum, item) => sum + item.quantity, 0)}
      />
      {page === "home" && <HomePage goProject={goProject} />}
      {page === "work" && (
        <WorkPage
          key={mobileViewport ? "mobile" : "desktop"}
          slides={workCards}
          goProject={goProject}
          {...(mobileViewport ? mobileWork : desktopWork)}
        />
      )}
      {page === "project" && (
        <ProjectPage
          key={current.id}
          current={current}
          selected={selected}
          goProject={goProject}
          desktop={!mobileViewport}
        />
      )}
      {page === "archive" && (
        <ArchivePage
          current={current}
          goProject={goProject}
          animate={animate}
          setAnimate={setAnimate}
          changeProject={changeProject}
        />
      )}
      {/* {page === "services" && (
        <ServicesPage
          {...{ good, setGood, modal, setModal, color, setColor, addToBag }}
        />
      )} */}
      {page === "about" && <AboutPage />}
      {page === "bag" && <BagPage items={bag} setItems={setBag} />}
      {page === "order" && <OrderPage items={bag} />}
    </div>
  );
}
