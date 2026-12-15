import '../../styles/components/brand-wordmark.css';
import { BRAND_MARK } from '../../config/brandMark';

const BRAND_LABELS = {
  full: 'Venn AI',
  short: 'Venn',
};

export default function BrandWordmark({
  variant = 'full',
  size = 19,
  className = '',
  style,
  ...props
}) {
  const label = BRAND_LABELS[variant] ?? BRAND_LABELS.full;
  const resolvedSize = typeof size === 'number' ? `${size}px` : size;
  const composedClassName = ['brand-wordmark', className].filter(Boolean).join(' ');

  return (
    <span
      className={composedClassName}
      style={{ '--brand-wordmark-size': resolvedSize, ...style }}
      aria-label={label}
      {...props}
    >
      <svg className="brand-wordmark__mark" viewBox={BRAND_MARK.viewBox} aria-hidden="true" focusable="false">
        <path d={BRAND_MARK.d} />
      </svg>
      <span className="brand-wordmark__text">{label}</span>
    </span>
  );
}
