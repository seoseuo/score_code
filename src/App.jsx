import { useEffect, useState } from "react";
import { projects } from "./data/content";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ProjectPage from "./pages/ProjectPage";
import ArchivePage from "./pages/ArchivePage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState("All");
  const [good, setGood] = useState(0);
  const [modal, setModal] = useState(false);
  const [color, setColor] = useState("Silver");
  const [bag, setBag] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const sync = () => {
      const [name, index] = window.location.hash.slice(1).split("/");
      setPage(
        ["work", "project", "archive", "services", "about"].includes(name)
          ? name
          : "home",
      );
      if (index && +index >= 1 && +index <= projects.length)
        setSelected(+index - 1);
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
    window.location.hash = `project/${index + 1}`;
  };
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);
  const current = projects[selected];
  const changeProject = (direction) =>
    setSelected(
      (index) => (index + direction + projects.length) % projects.length,
    );

  return (
    <div className={`site page-${page}`}>
      <Header page={page} bag={bag} />
      {page === "home" && <HomePage goProject={goProject} />}
      {page === "work" && (
        <WorkPage
          {...{
            filtered,
            selected,
            setSelected,
            current,
            changeProject,
            goProject,
            filter,
            setFilter,
          }}
        />
      )}
      {page === "project" && (
        <ProjectPage {...{ current, selected, goProject }} />
      )}
      {page === "archive" && (
        <ArchivePage
          {...{
            current,
            selected,
            setSelected,
            animate,
            setAnimate,
            changeProject,
          }}
        />
      )}
      {page === "services" && (
        <ServicesPage
          {...{ good, setGood, modal, setModal, color, setColor, setBag }}
        />
      )}
      {page === "about" && <AboutPage />}
    </div>
  );
}
