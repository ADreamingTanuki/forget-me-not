/** Rotation, in degrees, of each of the five petals around the flower's centre. */
const PETAL_ANGLES = [0, 72, 144, 216, 288];

/**
 * Decorative forget-me-not flower meant to sit behind the app's content as a low-contrast background shape.
 */
function ForgetMeNot() {
  return (
    <svg
      className="flower"
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      {PETAL_ANGLES.map((angle) => (
        <ellipse
          key={angle}
          cx="100"
          cy="55"
          rx="28"
          ry="38"
          fill="var(--flower)"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="14" fill="var(--flower-heart)" />
    </svg>
  );
}

export default ForgetMeNot;
