import React from 'react';
import {
  BoxSelect,
  Crosshair,
  Database,
  FolderKanban,
  GitCommitHorizontal,
  Grid3X3,
  Hexagon,
  Layers,
  PackageCheck,
  ScanEye,
  Scissors,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  TableProperties,
  Tags,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  BoxSelect,
  Hexagon,
  Layers,
  ScanEye,
  Crosshair,
  Tags,
  GitCommitHorizontal,
  Grid3X3,
  ShoppingBag,
  TableProperties,
  SlidersHorizontal,
  Scissors,
  Store,
  PackageCheck,
  FolderKanban,
  Database,
};

export function ServiceIcon({
  iconName,
  className = 'w-5 h-5',
}: {
  iconName: string;
  className?: string;
}) {
  const Icon = ICON_MAP[iconName] || BoxSelect;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}

export function ServiceMicroIllustration({ slug }: { slug: string }) {
  // Subtle, custom Soft Neutral architectural SVG technical diagrams for each service card
  switch (slug) {
    case 'bounding-box-annotation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <rect x="14" y="10" width="44" height="36" fill="none" stroke="#A58B72" strokeWidth="1.25" />
          <rect x="12" y="8" width="4" height="4" fill="#292720" />
          <rect x="56" y="44" width="4" height="4" fill="#292720" />
          <rect x="68" y="16" width="36" height="28" fill="#F0EDE6" stroke="#A9B4A1" strokeWidth="1.25" />
          <line x1="14" y1="28" x2="58" y2="28" stroke="#E5E1D9" strokeDasharray="2 2" />
        </svg>
      );
    case 'polygon-annotation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <polygon
            points="22,42 30,14 68,10 92,24 84,46 42,48"
            fill="#F0EDE6"
            stroke="#A58B72"
            strokeWidth="1.25"
          />
          {[
            [22, 42],
            [30, 14],
            [68, 10],
            [92, 24],
            [84, 46],
            [42, 48],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#292720" />
          ))}
        </svg>
      );
    case 'semantic-segmentation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <path d="M12,44 L12,18 Q36,10 60,22 T108,18 L108,44 Z" fill="#A9B4A1" fillOpacity="0.35" />
          <path d="M12,44 L12,30 Q42,24 72,34 T108,28 L108,44 Z" fill="#A9B8C6" fillOpacity="0.4" />
          <rect x="12" y="10" width="96" height="36" fill="none" stroke="#E5E1D9" strokeWidth="1" />
        </svg>
      );
    case 'instance-segmentation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <ellipse cx="44" cy="28" rx="20" ry="15" fill="#A9B4A1" fillOpacity="0.35" stroke="#292720" strokeWidth="1" />
          <ellipse cx="68" cy="30" rx="22" ry="14" fill="#A9B8C6" fillOpacity="0.4" stroke="#A58B72" strokeWidth="1" />
          <circle cx="92" cy="24" r="10" fill="#E5DED2" stroke="#292720" strokeWidth="1" />
        </svg>
      );
    case 'object-detection':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <rect x="18" y="12" width="38" height="32" fill="none" stroke="#292720" strokeWidth="1.2" />
          <path d="M37,22 L37,34 M31,28 L43,28" stroke="#A58B72" strokeWidth="1.2" />
          <rect x="66" y="18" width="34" height="24" fill="none" stroke="#A9B4A1" strokeWidth="1.2" />
          <circle cx="83" cy="30" r="3" fill="#A58B72" />
        </svg>
      );
    case 'image-classification':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <rect x="14" y="12" width="26" height="32" fill="#F0EDE6" stroke="#E5E1D9" />
          <rect x="47" y="12" width="26" height="32" fill="#E5DED2" stroke="#A58B72" />
          <rect x="80" y="12" width="26" height="32" fill="#F0EDE6" stroke="#E5E1D9" />
          <line x1="20" y1="36" x2="34" y2="36" stroke="#A58B72" strokeWidth="1.5" />
          <line x1="53" y1="36" x2="67" y2="36" stroke="#292720" strokeWidth="1.5" />
          <line x1="86" y1="36" x2="100" y2="36" stroke="#A9B4A1" strokeWidth="1.5" />
        </svg>
      );
    case 'keypoint-annotation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <polyline
            points="24,40 42,22 60,28 78,14 96,36"
            fill="none"
            stroke="#A58B72"
            strokeWidth="1.25"
          />
          {[
            [24, 40],
            [42, 22],
            [60, 28],
            [78, 14],
            [96, 36],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3" fill="#FFFFFF" stroke="#292720" strokeWidth="1.4" />
          ))}
        </svg>
      );
    case 'image-segmentation':
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <rect x="14" y="10" width="92" height="36" fill="#F0EDE6" stroke="#E5E1D9" />
          <path d="M40,46 C44,24 58,14 72,18 C84,22 86,36 78,46 Z" fill="#A58B72" fillOpacity="0.28" stroke="#292720" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 56" className="w-full h-14" aria-hidden="true">
          <rect x="16" y="12" width="38" height="32" fill="#F0EDE6" stroke="#E5E1D9" strokeWidth="1" />
          <line x1="64" y1="18" x2="104" y2="18" stroke="#292720" strokeWidth="1.4" />
          <line x1="64" y1="27" x2="96" y2="27" stroke="#A58B72" strokeWidth="1.2" />
          <line x1="64" y1="36" x2="88" y2="36" stroke="#E5E1D9" strokeWidth="1.2" />
        </svg>
      );
  }
}
