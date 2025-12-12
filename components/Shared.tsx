import React from 'react';
import { ChevronLeft, ChevronRight, Copy } from 'lucide-react';

// --- Icons ---

export const BackIcon = () => <ChevronLeft className="w-7 h-7 text-gray-700" />;
export const NextIcon = () => <ChevronRight className="w-5 h-5 text-gray-400" />;
export const CopyIcon = () => <Copy className="w-5 h-5 text-gray-400" />;

export const AdChoicesIcon = () => (
  <svg width="28" height="14" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
     <path d="M0 0H34V16H0V0Z" fill="#fff"/>
     <path d="M0 0H14L16 8L14 16H0V0Z" fill="#005CB9"/>
     <path d="M2.5 6L5.5 10L11.5 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
     <path d="M17 3L23 13" stroke="#005CB9" strokeWidth="2" strokeLinecap="round"/>
     <path d="M23 3L17 13" stroke="#005CB9" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const RadioIcon: React.FC<{ selected: boolean }> = ({ selected }) => (
  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selected ? 'border-[#ff6600]' : 'border-gray-300'}`}>
    {selected && <div className="w-2.5 h-2.5 rounded-full bg-[#ff6600]" />}
  </div>
);

// --- Components ---

interface HeaderProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, showBack = true }) => {
  return (
    <div className="sticky top-0 z-10 bg-white flex items-center h-14 px-4 border-b border-gray-100 flex-shrink-0">
      {showBack && (
        <button onClick={onBack} className="absolute left-4 p-1 -ml-1 active:opacity-50 transition-opacity">
          <BackIcon />
        </button>
      )}
      <h1 className="flex-1 text-center text-lg font-semibold text-gray-800 truncate px-8">{title}</h1>
    </div>
  );
};

interface SectionTitleProps {
  title: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title }) => (
  <div className="px-4 py-3 text-sm font-medium text-gray-500 bg-gray-50/50 uppercase tracking-wide">
    {title}
  </div>
);

interface ToggleProps {
  active: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({ active }) => (
  <div
    className={`w-12 h-7 rounded-full flex items-center transition-colors duration-200 px-0.5 ${
      active ? 'bg-[#ff6600]' : 'bg-gray-200'
    }`}
  >
    <div
      className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
        active ? 'translate-x-5' : 'translate-x-0'
      }`}
    />
  </div>
);

interface ListItemProps {
  label: string;
  subLabel?: string;
  rightElement?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  labelClassName?: string;
  icon?: React.ReactNode;
}

export const ListItem: React.FC<ListItemProps> = ({
  label,
  subLabel,
  rightElement = <NextIcon />,
  onClick,
  className = "",
  labelClassName = "text-gray-900 font-medium",
  icon
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white px-4 py-4 flex items-center justify-between border-b border-gray-100 last:border-0 active:bg-gray-50 transition-colors cursor-pointer ${className}`}
    >
      <div className="flex flex-col flex-1 pr-4">
        <div className="flex items-center">
            {icon}
            <span className={`text-base ${labelClassName}`}>{label}</span>
        </div>
        {subLabel && <span className="text-xs text-gray-400 mt-1 leading-snug">{subLabel}</span>}
      </div>
      <div className="flex-shrink-0">
        {rightElement}
      </div>
    </div>
  );
};