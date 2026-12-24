/** The Flicxer Studio mark: a bolt standing inside a halo. Its two colors follow the theme, in index.css. */
export default function StartupLogo() {
  return (
    <svg className="startup-logo" viewBox="231 18 374 588" aria-hidden="true">
      <clipPath id="startup-bolt">
        <path d="M490 28L418 306L576 288L300 596L402 371L266 398z" />
        <path d="M461 92L404 310L533 299L325 555L433 355L308 369z" />
      </clipPath>
      <mask id="startup-front" maskUnits="userSpaceOnUse" x="0" y="0" width="859" height="627">
        <path fill="#fff" d="M0 0h859v627H0z" />
        <path fill="#000" d="M0 191h859v80H0z" clipPath="url(#startup-bolt)" />
      </mask>
      <path className="halo" fillRule="evenodd" mask="url(#startup-front)" d="M241 191a177 48 0 1 0 354 0a177 48 0 1 0-354 0zM265 191a153 25 0 1 1 306 0a153 25 0 1 1-306 0z" />
      <path className="bolt" fillRule="evenodd" d="M490 28L418 306L576 288L300 596L402 371L266 398zM461 92L404 310L533 299L325 555L433 355L308 369z" />
    </svg>
  );
}
