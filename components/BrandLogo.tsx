import Image from "next/image";
import logoImg from "@/public/logo/Logo Pt.ReFer.png";

type BrandLogoProps = {
  size?: "navbar" | "footer";
  eager?: boolean;
  className?: string;
};

const CONTAINER_SIZES = {
  navbar: "h-7 w-[122px] md:h-8 md:w-[136px]",
  footer: "h-8 w-[136px]",
} as const;

const IMAGE_SIZES = {
  navbar: "w-[160px] h-[160px] md:w-[180px] md:h-[180px]",
  footer: "w-[180px] h-[180px]",
} as const;

export default function BrandLogo({
  size = "navbar",
  eager = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`relative block overflow-hidden shrink-0 ${CONTAINER_SIZES[size]} ${className}`}
    >
      <Image
        src={logoImg}
        alt="Pt.ReFer"
        sizes="180px"
        loading={eager ? "eager" : "lazy"}
        className={`pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none mix-blend-lighten ${IMAGE_SIZES[size]}`}
      />
    </span>
  );
}
