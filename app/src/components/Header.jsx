export default function Header({ page, bag }) {
  return (
    <header className="header">
      {page === "work" && (
        <nav className="work-navigation" aria-label="Work navigation">
          <a href="#home" aria-label="Score & Code 홈">
            <picture>
              <source media="(max-width: 800px)" srcSet="/assets/chips/M.WORK.svg" />
              <img src="/assets/chips/WORK.svg" alt="" />
            </picture>
          </a>
          <a href="#archive" aria-label="Archive">
            <img src="/assets/chips/ARCHIVE.svg" alt="" />
          </a>
          <a href="#services" aria-label="Services">
            <img src="/assets/chips/ARCHIVE-1.svg" alt="" />
          </a>
          <a href="#about" aria-label="About">
            <img src="/assets/chips/ARCHIVE-2.svg" alt="" />
          </a>
        </nav>
      )}
      <a className="brand" href="#home">
        <span>score&amp;code</span>
        {page === "home" && (
          <img className="home-brand-logo" src="/assets/work/logo.svg" alt="" />
        )}
        {page === "project" && (
          <img
            className="project-brand-logo"
            src="/assets/work/logo.svg"
            alt=""
          />
        )}
        {page === "services" && (
          <img
            className="services-brand-logo"
            src="/assets/work/logo.svg"
            alt=""
          />
        )}
        {page === "about" && (
          <img
            className="about-brand-logo"
            src="/assets/work/logo.svg"
            alt=""
          />
        )}
      </a>
      <p className="header-description">
        {page === "services" ? (
          <>
            Score &amp; Code Goods.
            <br />
            Objects designed by Yool,
            <br />
            note by note.
          </>
        ) : (
          "Graphic · BX · AI Design Studio."
        )}
      </p>
      <nav className="main-navigation" aria-label="Main navigation">
        {["Work", "Archive", "Services", "About"].map((item) => (
          <a
            key={item}
            className={
              page === item.toLowerCase() ||
              (item === "Work" && page === "project")
                ? "active"
                : ""
            }
            href={`#${item.toLowerCase()}`}
          >
            {item}
          </a>
        ))}
        {page === "services" && <span className="bag">BAG {bag}</span>}
      </nav>
    </header>
  );
}
