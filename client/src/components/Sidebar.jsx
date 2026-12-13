const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '◫' },
  { id: 'all', label: 'All Tasks', icon: '☰' },
  { id: 'Pending', label: 'Pending', icon: '○' },
  { id: 'In Progress', label: 'In Progress', icon: '◐' },
  { id: 'Completed', label: 'Completed', icon: '●' },
];

export default function Sidebar({ activeView, onSelectView, counts, isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-mark">TF</span>
            <div>
              <h1 className="brand-title">TaskFlow</h1>
              <p className="brand-subtitle">Personal Workspace</p>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            const count =
              item.id === 'dashboard'
                ? null
                : item.id === 'all'
                ? counts.total
                : counts[item.id] ?? 0;

            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                onClick={() => {
                  onSelectView(item.id);
                  onClose();
                }}
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="nav-label">{item.label}</span>
                {count !== null && <span className="nav-badge">{count}</span>}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
