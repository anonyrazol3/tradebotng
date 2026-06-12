const tabs = [
  { id: "chat", icon: "💬", label: "AI Assistant" },
  { id: "features", icon: "⚡", label: "Features" },
  { id: "about", icon: "ℹ️", label: "About" },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`sidebar-btn ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className="sidebar-icon">{tab.icon}</span>
          <span className="sidebar-label">{tab.label}</span>
        </button>
      ))}
    </aside>
  );
}
