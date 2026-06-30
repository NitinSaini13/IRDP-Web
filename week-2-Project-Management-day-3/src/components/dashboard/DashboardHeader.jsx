// src/components/dashboard/DashboardHeader.jsx
import DashboardActions from "./DashboardActions";
import StatusTabs from "./StatusTabs";

function DashboardHeader({ 
  projects, 
  onCreateClick,
  activeTab,
  setActiveTab,
  sortBy,
  setSortBy,
  filterStatus,
  setFilterStatus
}) {
  // Ensure projects is an array
  const projectList = Array.isArray(projects) ? projects : [];
  
  const totalProjects = projectList.length;
  const activeProjects = projectList.filter(
    (project) => project.stage === "Execution" || project.stage === "Planning"
  ).length;
  const onHoldProjects = projectList.filter(
    (project) => project.stage === "On Hold" || project.stage === "On hold"
  ).length;
  const completedProjects = projectList.filter(
    (project) => project.stage === "Completed"
  ).length;

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      {/* Row 1: Projects Title + Total Projects */}
      <div className="mb-3">
        <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
        <p className="text-sm text-gray-500">{totalProjects} Total Projects</p>
      </div>

      {/* Row 2: Status Tabs + Actions in ONE ROW */}
      <div className="flex items-center justify-between">
        {/* Status Tabs */}
        <StatusTabs
          total={totalProjects}
          active={activeProjects}
          onHold={onHoldProjects}
          completed={completedProjects}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Actions - Sort, Filter, Create */}
        <DashboardActions 
          onCreateClick={onCreateClick}
          sortBy={sortBy}
          setSortBy={setSortBy}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />
      </div>
    </div>
  );
}

export default DashboardHeader;