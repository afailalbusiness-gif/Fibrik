import {useState} from 'react';

export type DockTabId = 'compare' | 'track' | 'speed' | 'charter';

interface FloatingDockProps {
  activeTab: DockTabId;
  labels: {
    compare: string;
    track: string;
    speed: string;
    charter: string;
  };
  onSelect: (tab: DockTabId) => void;
}

export function FloatingDock({activeTab, labels, onSelect}: FloatingDockProps) {
  const [drawCounter, setDrawCounter] = useState<Record<DockTabId, number>>({
    compare: 1,
    track: 0,
    speed: 0,
    charter: 0,
  });

  const handlePress = (id: DockTabId) => {
    setDrawCounter((prev) => ({...prev, [id]: prev[id] + 1}));
    onSelect(id);
  };

  const items: {
    id: DockTabId;
    label: string;
    swimDelay: string;
    renderSvg: (active: boolean) => React.ReactNode;
  }[] = [
    {
      id: 'compare',
      label: labels.compare,
      swimDelay: '0s',
      renderSvg: () => (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          className="dock-svg-swim"
          style={{animationDelay: '0s'}}
        >
          <path
            className="draw-stroke"
            d="M4 7h16M4 12h11M4 17h7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="draw-stroke" cx="18" cy="16" r="3" />
        </svg>
      ),
    },
    {
      id: 'track',
      label: labels.track,
      swimDelay: '0.35s',
      renderSvg: () => (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          className="dock-svg-swim"
          style={{animationDelay: '0.35s'}}
        >
          <path
            className="draw-stroke"
            d="M9 11l3 3L22 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="draw-stroke"
            d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'speed',
      label: labels.speed,
      swimDelay: '0.7s',
      renderSvg: () => (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          className="dock-svg-swim"
          style={{animationDelay: '0.7s'}}
        >
          <path
            className="draw-stroke"
            d="M12 14l4-4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="draw-stroke"
            d="M3.34 19a10 10 0 1 1 17.32 0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'charter',
      label: labels.charter,
      swimDelay: '1.05s',
      renderSvg: () => (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          className="dock-svg-swim"
          style={{animationDelay: '1.05s'}}
        >
          <path
            className="draw-stroke"
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <nav className="glass-dock" aria-label="التنقل الرئيسي">
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={`${item.id}-${drawCounter[item.id]}`}
              type="button"
              onClick={() => handlePress(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center py-1.5 px-1 rounded-full transition-colors ${
                active ? 'dock-item-active text-[#E6C25A]' : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.renderSvg(active)}
              <span className="text-[10.5px] font-extrabold mt-1 leading-none whitespace-nowrap">
                {item.label}
              </span>
              <span
                className="mt-1 rounded-full transition-all duration-300"
                style={{
                  width: active ? '20px' : '0px',
                  height: '3px',
                  backgroundColor: '#E6C25A',
                  boxShadow: active ? '0 0 10px rgba(230, 194, 90, 0.8)' : 'none',
                }}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
