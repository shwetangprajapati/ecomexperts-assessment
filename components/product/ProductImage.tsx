import Image from "next/image";

export function ProductImage({
  src,
  alt,
  size = 220,
  className = "",
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`product-image ${className}`.trim()}>
      <Image src={src} alt={alt} width={size} height={size} />
    </div>
  );
}
