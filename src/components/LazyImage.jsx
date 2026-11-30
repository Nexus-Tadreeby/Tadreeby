import { useState, useRef, useEffect } from "react";

/**
 * @param {{
 * "src": string,
 * "alt": string,
 * "w": number,
 * "h": number,
 * "srcSet"?: string,
 * "sizes"?: string,
 * "fit"?: "cover"|"contain",
 * "priority"?: boolean,
 * "placeholder"?: "color" | "skeleton",
 * "className"?: string,
 * "onLoad"?: function,
 * "onError"?: function,
 * }} param0
 * @returns
 */

function LazyImage({
  src,
  alt,
  w,
  h,
  srcSet,
  sizes,
  priority = false,
  placeholder = "color",
  fit = "cover",
  className = "",
  onLoad,
  onError,
}) {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    // @ts-ignore
    if (img && img.complete && img.naturalWidth > 0) setIsLoaded(true);
  }, [src]);

  const boxStyle = {
    position: "relative",
    overflow: "hidden",
    width: "100%",
    maxWidth: w,
    aspectRatio: `${w} / ${h}`,
  };

  if (hasError) {
    return (
      <div
        role={alt ? "img" : "presentation"}
        aria-label={alt || undefined}
        className={`placeholder-error ${className}`.trim()}
        // @ts-ignore
        style={boxStyle}
      />
    );
  }

  return (
    <div className={className} 
// @ts-ignore
    style={boxStyle}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`placeholder-${placeholder}`}
          style={{ position: "absolute", inset: 0 }}
        >
          {placeholder === "skeleton" && (
            <div
              className="animate-pulse bg-gray-200 dark:bg-gray-700"
              style={{ width: "100%", height: "100%" }}
            />
          )}
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={w}
        height={h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"} // React 19 / 18.3+
        onLoad={() => {
          setIsLoaded(true);
          onLoad?.();
        }}
        onError={() => {
          setHasError(true);
          onError?.();
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: fit,
          opacity: isLoaded ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
    </div>
  );
}

export default LazyImage;
