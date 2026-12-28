// Each page sizes or hides the shared logo in its own stylesheet.
const logoClass = {
  home: "home-brand-logo",
  project: "project-brand-logo",
  services: "services-brand-logo",
  bag: "services-brand-logo",
  order: "services-brand-logo",
  archive: "archive-brand-logo",
  about: "about-brand-logo",
};
const shopPages = ["services", "bag", "order"];

export default function Header({ page, bag }) {
  return (
    <header className="header">
      {page === "work" && (
        <nav className="work-navigation" aria-label="Work navigation">
          <a href="#home" aria-label="Score & Code 홈">
            <span className="work-wordmark">
              <img src="/assets/work/scoreandcode-wordmark-black.svg" alt="" />
            </span>
            <picture>
              <source
                media="(max-width: 800px)"
                srcSet="/assets/chips/M.WORK.svg"
              />
              <img src="/assets/chips/WORK.svg" alt="" />
            </picture>
          </a>
          <a href="#archive" aria-label="Archive">
            <img src="/assets/chips/ARCHIVE.svg" alt="" />
          </a>
          {/* <a href="#services" aria-label="Services">
            <img src="/assets/chips/ARCHIVE-1.svg" alt="" />
          </a> */}
          <a href="#about" aria-label="About">
            <img src="/assets/chips/ARCHIVE-2.svg" alt="" />
          </a>
        </nav>
      )}
      <a className="brand" href="#home">
        <span>score&amp;code</span>
        {logoClass[page] && (
          <img className={logoClass[page]} src="/assets/work/logo.svg" alt="" />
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
        {["Work", "Archive", /* "Services", */ "About"].map((item) => (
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
        {shopPages.includes(page) && (
          <a className="bag" href="#bag" aria-label={`장바구니, ${bag}개`}>
            BAG {bag}
          </a>
        )}
      </nav>
    </header>
  );
}
