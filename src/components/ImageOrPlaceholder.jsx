
import { useState } from "react";
import { BedDouble } from "lucide-react";

function ImageOrPlaceholder({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div
      className={`image-placeholder ${className}`}
      role="img"
      aria-label={`${alt} image placeholder`}
    >
      <BedDouble size={30} strokeWidth={1.3} />
      <span>Add your hotel photo</span>
    </div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

export default ImageOrPlaceholder;
