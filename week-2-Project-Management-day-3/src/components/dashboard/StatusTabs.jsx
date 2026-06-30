// src/components/dashboard/StatusTabs.jsx
function StatusTabs({ 
  total, 
  active, 
  onHold, 
  completed,
  activeTab,
  setActiveTab 
}) {
  const tabs = [
    { label: 'All', count: total, value: 'All' },
    { label: 'Active', count: active, value: 'Active' },
    { label: 'On Hold', count: onHold, value: 'On hold' },
    { label: 'Completed', count: completed, value: 'Completed' },
  ];

  return (
    <div className="flex items-center gap-6 text-sm">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => setActiveTab(tab.value)}
          className={`font-medium transition ${
            activeTab === tab.value
              ? 'text-violet-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label} {tab.count}
        </button>
      ))}
    </div>
  );
}

export default StatusTabs;