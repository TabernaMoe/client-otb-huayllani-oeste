export default function TabsComponent({
  tabs = [],
  value,
  onChange,
  className = '',
}) {
  return (
    <div
      role="tablist"
      className={`
        flex w-full items-center gap-2
        rounded-2xl border border-slate-200
        bg-white p-2 shadow-sm
        ${className}
      `}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = value === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => onChange?.(tab.value)}
            className={`
              inline-flex flex-1 items-center
              justify-center gap-2
              rounded-xl px-3 py-3
              text-sm font-semibold whitespace-nowrap
              transition-all duration-200
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-emerald-500
              focus-visible:ring-offset-2
              disabled:cursor-not-allowed
              disabled:opacity-50
              ${
                isActive
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }
            `}
          >
            {Icon && <Icon className="h-5 w-5 shrink-0" />}

            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
