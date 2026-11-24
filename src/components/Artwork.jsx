import { useEffect, useState } from "react";

export default function Artwork({ src, label, className = "" }) {
  const [missing, setMissing] = useState(false);
  useEffect(() => setMissing(false), [src]);
  return (
    <div className={`artwork ${className}`}>
      {!missing && (
        <img src={src} alt={label} onError={() => setMissing(true)} />
      )}
      {missing && <span className="artwork-placeholder">{label}</span>}
    </div>
  );
}
