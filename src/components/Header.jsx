export default function Header({ page, bag }) {
  return (
    <header className="header">
      <a className="brand" href="#home">
        score&amp;code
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
      <nav aria-label="Main navigation">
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
