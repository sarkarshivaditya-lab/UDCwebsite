import React from "react";

type Props = {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean  // true for above-the-fold images (e.g., header logo, hero)
  style?: React.CSSProperties
}

export default function ResponsiveImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  style
}: Props) {
  const ratioStyle: React.CSSProperties = {
    aspectRatio: `${width} / ${height}`,
    display: "block",
    width: "100%",
    height: "auto",
    ...style
  };

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={ratioStyle}
    />
  );
}
