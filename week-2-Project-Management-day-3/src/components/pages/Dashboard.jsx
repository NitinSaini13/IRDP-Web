// src/pages/Dashboard.jsx
import { AlertCircle, CheckCircle, FolderKanban, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../services/projectService";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: projects.length,
    onTrack: projects.filter(p => p.status === 'On Track').length,
    atRisk: projects.filter(p => p.status === 'At Risk').length,
    completed: projects.filter(p => p.status === 'Completed').length,
  };

  const statCards = [
    { label: 'All Projects', value: stats.total, icon: FolderKanban, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'On Track', value: stats.onTrack, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'At Risk', value: stats.atRisk, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back!</p>
        </div>
        <Link
          to="/projects"
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg"
        >
          <Plus size={16} />
          View All Projects
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                  <Icon size={20} className={stat.color} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                  <p className="text-xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Projects Preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900">Recent Projects</h2>
          <Link to="/projects" className="text-sm text-violet-600 hover:text-violet-700">
            View All
          </Link>
        </div>
        <div className="space-y-3">
          {projects.slice(0, 3).map((project) => (
            <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">{project.projectName}</p>
                <p className="text-xs text-gray-500">{project.client || 'No client'}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">{project.progress || 0}%</span>
                <div className="w-16 h-1.5 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-violet-600 rounded-full"
                    style={{ width: `${project.progress || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <p className="text-center text-gray-400 py-4">No projects yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;