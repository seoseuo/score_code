const COLUMN_GAP = 24;

const designWidth = (image) =>
  Number(image.figmaSize.split("x")[0]) || image.widthPx;
const sum = (values) => values.reduce((total, value) => total + value, 0);

/**
 * Groups image numbers into rows, each a list of columns, each a list of images.
 * Images that no row mentions get a row of their own.
 */
export function groupRows(imageCount, rows = []) {
  const groups = [];
  for (let first = 1; first <= imageCount;) {
    const row = rows.find((columns) => columns.flat()[0] === first) ?? [first];
    groups.push(row.map((column) => [column].flat()));
    first += row.flat().length;
  }
  return groups;
}

// Every row fills the box. Columns share it so that they end level with no
// cropping (stacked images have no gap between them). A design-split row keeps
// the Figma widths because level columns would shrink one image.
function columnShares(columns, designSplit) {
  return columns.map((images) =>
    designSplit
      ? Math.max(...images.map(designWidth))
      : 1000 / sum(images.map((image) => image.heightPx / image.widthPx)),
  );
}

/** One row of artwork. `detail` holds the PC layout and is absent on mobile. */
export default function ProjectMedia({ images, columns, detail, imageId }) {
  const start = columns[0][0];
  const imageAt = (n) => images[n - 1];
  const captionOf = (n) => imageAt(detail?.captionFrom?.[n] ?? n).figmaCaption;
  const isListed = (rows) => Boolean(rows?.includes(start));

  const flush = isListed(detail?.flushRows);
  const sharedCaption = isListed(detail?.sharedCaptionRows);
  const showCaptions = !sharedCaption && !isListed(detail?.captionlessRows);

  const className = [
    "project-media project-reveal",
    columns.length === 1 && "single",
    detail && "project-media-desktop",
    flush && "project-media-flush",
  ]
    .filter(Boolean)
    .join(" ");
  const style = { "--columns": columns.length };
  if (detail) {
    const shares = columnShares(
      columns.map((column) => column.map(imageAt)),
      isListed(detail.designSplitRows),
    );
    style["--row-columns"] = shares
      .map((share) => `minmax(0, ${share}fr)`)
      .join(" ");
    style["--row-gap"] = `${flush && columns.length > 1 ? 0 : COLUMN_GAP}px`;
  }

  return (
    <div className={className} style={style}>
      {sharedCaption && (
        <p className="project-row-caption">{imageAt(start).figmaCaption}</p>
      )}
      {columns.map((column) => (
        <div className="project-media-column" key={column[0]}>
          {column.map((n) => {
            const image = imageAt(n);
            return (
              <figure key={image.file} id={imageId(n)}>
                <img
                  src={image.src}
                  width={image.widthPx}
                  height={image.heightPx}
                  loading={start === 1 ? "eager" : "lazy"}
                  alt={captionOf(n)}
                />
                {showCaptions && n === column.at(-1) && (
                  <figcaption>{captionOf(column[0])}</figcaption>
                )}
              </figure>
            );
          })}
        </div>
      ))}
    </div>
  );
}
