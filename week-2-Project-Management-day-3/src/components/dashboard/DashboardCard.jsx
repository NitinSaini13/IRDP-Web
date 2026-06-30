// src/components/dashboard/DashboardCard.jsx
import { formatLastActivity } from "../utils/DateFormate";

function DashboardCard({ project }) {
  // If project is undefined, return null
  if (!project) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow p-5 border hover:shadow-lg transition-shadow cursor-pointer">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-semibold text-lg">{project.projectName || 'Unnamed Project'}</h2>
          {project.client && (
            <p className="text-gray-400 text-sm">{project.client}</p>
          )}
          {project.leadName && (
            <p className="text-xs text-gray-500">Lead: {project.leadName}</p>
          )}
        </div>
        <span className="text-gray-400 text-sm font-medium">
          P-{project.id}
        </span>
      </div>

      {/* Stage */}
      <div className="mt-5">
        <p className="text-sm text-gray-500">Stage</p>
        <h3 className="text-purple-600 font-semibold">{project.stage || 'Planning'}</h3>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress || 0}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-gray-400">
            {formatLastActivity(project.lastActivity)}
          </span>
          <span className="text-xs font-semibold">{project.progress || 0}%</span>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard;