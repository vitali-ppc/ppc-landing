// Google Partner badge (owner 27.12.2026). Official code from the Google Partners account:
// the image stays on gstatic, unchanged, at its default size (viewBox 152 x 145.5).
// Google allows the badge only on sites listed in the company's Partners profile.
export default function PartnerBadge() {
  return (
    <a
      href="https://www.google.com/partners/agency?id=8270325116"
      target="_blank"
      rel="noopener"
      style={{ display: 'inline-block', lineHeight: 0 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
        alt="Google Partner"
        width={152}
        height={146}
        loading="lazy"
      />
    </a>
  )
}
