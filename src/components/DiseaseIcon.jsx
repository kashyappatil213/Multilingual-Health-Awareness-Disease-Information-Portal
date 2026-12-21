import {
  Droplet,
  Waves,
  Wind,
  HeartPulse,
  Bug
} from 'lucide-react';

const ICON_MAP = {
  droplet: Droplet,
  waves: Waves,
  wind: Wind,
  'heart-pulse': HeartPulse,
  bug: Bug
};

const THEME_CLASSES = {
  blue: 'bg-[#e8f2fc] text-[#0b5ea8] border-[#c4def7]',
  teal: 'bg-[#e6f6f5] text-[#0f766e] border-[#b7e4e0]',
  indigo: 'bg-[#eef2ff] text-[#3730a3] border-[#c7d2fe]',
  rose: 'bg-[#fdecec] text-[#b42318] border-[#f6c7c4]',
  green: 'bg-[#e7f6ee] text-[#1c7c54] border-[#b9e4cd]'
};

export function DiseaseIcon({ iconKey, theme = 'blue', size = 'md', className = '' }) {
  const Icon = ICON_MAP[iconKey] || Droplet;
  const themeClass = THEME_CLASSES[theme] || THEME_CLASSES.blue;
  const boxSize = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-9 w-9 rounded-lg' : 'h-12 w-12 rounded-xl';
  const iconSize = size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border ${boxSize} ${themeClass} ${className}`}
      aria-hidden="true"
    >
      <Icon className={iconSize} strokeWidth={2} />
    </span>
  );
}
