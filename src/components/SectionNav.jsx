import { SECTION_ORDER } from '../data/diseases';

export function SectionNav({ activeSection, labels, ariaLabel, onJump }) {
  return (
    <nav
      aria-label={ariaLabel}
      className="no-print sticky top-[61px] z-30 -mx-4 border-b border-[#d9e4ef] bg-[#f4f7fa]/95 px-4 py-2.5 backdrop-blur-xs sm:top-[65px] sm:mx-0 sm:rounded-2xl sm:border sm:bg-white sm:px-3"
    >
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
        {SECTION_ORDER.map((key, index) => {
          const isActive = activeSection === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onJump(key)}
              aria-current={isActive ? 'true' : undefined}
              className={`min-h-[42px] shrink-0 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-[#0b5ea8] bg-[#0b5ea8] text-white'
                  : 'border-[#d6e0eb] bg-white text-[#28425e] hover:border-[#0b5ea8] hover:text-[#0b5ea8]'
              }`}
            >
              {index + 1}. {labels[key]}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
