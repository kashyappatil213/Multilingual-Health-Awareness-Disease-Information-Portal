import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export function WarningNotice({ variant = 'disclaimer', title, children }) {
  const styles = {
    emergency: {
      wrapper: 'border-[#f3b8b4] bg-[#fef2f2] text-[#7f1d1d]',
      iconWrap: 'text-[#b91c1c]',
      title: 'text-[#991b1b]',
      Icon: AlertTriangle
    },
    guideline: {
      wrapper: 'border-[#e8cc8f] bg-[#fffbeb] text-[#6d4206]',
      iconWrap: 'text-[#b45309]',
      title: 'text-[#78350f]',
      Icon: Info
    },
    disclaimer: {
      wrapper: 'border-[#c4def7] bg-[#f0f7fd] text-[#1e3a5f]',
      iconWrap: 'text-[#0b5ea8]',
      title: 'text-[#084a85]',
      Icon: ShieldAlert
    }
  };

  const cfg = styles[variant] || styles.disclaimer;
  const Icon = cfg.Icon;

  return (
    <aside
      role={variant === 'emergency' ? 'alert' : 'note'}
      className={`rounded-2xl border p-4 sm:p-5 ${cfg.wrapper}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${cfg.iconWrap}`} aria-hidden="true" />
        <div className="min-w-0 flex-1 space-y-1">
          {title && (
            <h3 className={`text-base font-bold leading-snug sm:text-lg ${cfg.title}`}>
              {title}
            </h3>
          )}
          <div className="text-sm leading-relaxed sm:text-base">{children}</div>
        </div>
      </div>
    </aside>
  );
}
