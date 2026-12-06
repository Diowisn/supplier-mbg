import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  variant?: "default" | "light";
  showTagline?: boolean;
};

export function BrandLogo({
  className,
  variant = "default",
  showTagline = false,
}: BrandLogoProps) {
  const light = variant === "light";

  return (
    <svg
      viewBox={showTagline ? "0 0 400 112" : "0 0 400 96"}
      role="img"
      aria-label="Dapur 25 Supplier"
      className={cn("h-auto w-[190px]", className)}
    >
      <g fill={light ? "#ffffff" : "#E11D84"}>
        <text
          x="0"
          y="70"
          fontSize="82"
          fontWeight="900"
          letterSpacing="-9"
          fontFamily="var(--font-plus-jakarta), Arial, sans-serif"
        >
          25
        </text>
      </g>
      <circle cx="78" cy="17" r="7" fill="#4FA57B" />
      <text
        x="116"
        y="43"
        fill={light ? "#ffffff" : "#281621"}
        className={light ? undefined : "fill-ink"}
        fontSize="29"
        fontWeight="800"
        letterSpacing="-0.6"
        fontFamily="var(--font-plus-jakarta), Arial, sans-serif"
      >
        DAPUR 25
      </text>
      <text
        x="119"
        y="71"
        fill={light ? "#FFC5E5" : "#E11D84"}
        fontSize="15.5"
        fontWeight="600"
        letterSpacing="7.4"
        fontFamily="var(--font-plus-jakarta), Arial, sans-serif"
      >
        SUPPLIER
      </text>
      {showTagline ? (
        <text
          x="119"
          y="96"
          fill={light ? "#ffffff" : "#5F4B57"}
          className={light ? undefined : "fill-ink-soft"}
          opacity={light ? 0.8 : 0.9}
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.3"
          fontFamily="var(--font-plus-jakarta), Arial, sans-serif"
        >
          MITRA PENGADAAN BAHAN BAKU MBG
        </text>
      ) : null}
    </svg>
  );
}
