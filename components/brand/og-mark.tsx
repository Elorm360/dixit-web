// The DIXIT monogram for generated images (share card, app icon).
// Same paths as public/brand/dixit-mark.svg, without the wordmark.
export function OgMark({ size, radius = 0 }: { size: number; radius?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: "linear-gradient(90deg, #d5a51c, #f8e36b, #d5a51c)",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="150 81 220 220" fill="#050505">
        <path d="M187 86h64c67 0 108 43 108 105v1c0 62-41 105-108 105h-64V86zm32 30v151h31c49 0 77-29 77-75v-1c0-46-28-75-77-75h-31z" />
        <path d="M160 177h111v31H160z" />
      </svg>
    </div>
  );
}
