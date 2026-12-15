import { BRAND_MARK } from '../../config/brandMark';

// The VAI mark as inline SVG; colour comes from CSS `fill`, size from CSS height (width follows).
export default function BrandMark({ className = '' }) {
  return (
    <svg className={className} viewBox={BRAND_MARK.viewBox} aria-hidden="true" focusable="false">
      <path d={BRAND_MARK.d} />
    </svg>
  );
}
