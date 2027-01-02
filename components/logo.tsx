/** The AD monogram. Keep in step with app/icon.svg, the browser tab icon. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden="true" className={className}>
      <rect width="1000" height="1000" rx="29" />
      <path
        fill="#fff"
        d="M348.4 230.1L563.4 667H637.8C742.3 667 805.8 595.1 805.8 499.8C805.8 404.4 742.3 332.5 637.8 332.5H572.6V544.5L417.8 230.1H637.8C803.9 230.1 917 346 917 499.8C917 654 803.9 770.5 637.8 770.5H496.1L348.1 454.4L286.8 585H340.6L385.4 680.8H242.1L200.3 770.5H83.3Z"
      />
    </svg>
  );
}
