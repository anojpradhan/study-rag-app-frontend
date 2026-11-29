type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <div
      className={`flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 ${className}`}
    >
      <img
        src="/brand/hoistudy.png"
        alt="HoiStudy"
        className="size-full object-contain"
      />
    </div>
  );
}
