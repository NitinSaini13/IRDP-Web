// src/pages/ProjectsPage.jsx
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../dashboard/DashboardHeader";
import CreateProjectModal from "../modal/CreateProjectModal";
import { getProjects } from "../services/projectService";

function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'On Track', 'On Hold', 'At Risk'

  // Memoize loadProjects to prevent unnecessary re-renders
  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Handle project creation success
  const handleProjectCreated = useCallback(async () => {
    console.log('Refreshing projects list after creation');
    await loadProjects();
  }, [loadProjects]);

  // Handle modal close
  const handleCloseModal = useCallback(() => {
    console.log('Closing create project modal');
    setShowModal(false);
  }, []);

  // Stage styles
  const stageStyles = {
    Planning: {
      badge: "bg-[#F4EBFF] text-[#7C3AED]",
      progress: "bg-[#7C3AED]",
    },
    Execution: {
      badge: "bg-[#EEF4FF] text-[#2563EB]",
      progress: "bg-[#2563EB]",
    },
    Completed: {
      badge: "bg-[#EAFBF1] text-[#16A34A]",
      progress: "bg-[#16A34A]",
    },
    "On Hold": {
      badge: "bg-[#FEECEC] text-[#DC2626]",
      progress: "bg-[#DC2626]",
    },
    "On hold": {
      badge: "bg-[#FEECEC] text-[#DC2626]",
      progress: "bg-[#DC2626]",
    },
  };

  // Status styles
  const statusStyles = {
    "On track": "bg-[#EAFBF1] text-[#16A34A]",
    "On Track": "bg-[#EAFBF1] text-[#16A34A]",
    "At risk": "bg-[#FEECEC] text-[#DC2626]",
    "At Risk": "bg-[#FEECEC] text-[#DC2626]",
    "On Hold": "bg-[#FFF3E0] text-[#E65100]",
    "On hold": "bg-[#FFF3E0] text-[#E65100]",
  };

  // Filter projects by tab
  const tabFilteredProjects = projects.filter(project => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Active') {
      return project.stage === 'Execution' || project.stage === 'Planning';
    }
    if (activeTab === 'On hold') {
      return project.stage === 'On Hold' || project.stage === 'On hold';
    }
    if (activeTab === 'Completed') {
      return project.stage === 'Completed';
    }
    return true;
  });

  // Filter by status (On Track, On Hold, At Risk)
  const statusFilteredProjects = tabFilteredProjects.filter(project => {
    if (filterStatus === 'all') return true;
    
    // Handle different case variations
    const projectStatus = project.status?.toLowerCase();
    const filterStatusLower = filterStatus.toLowerCase();
    
    if (filterStatusLower === 'on track') {
      return projectStatus === 'on track' || projectStatus === 'on track';
    }
    if (filterStatusLower === 'on hold') {
      return projectStatus === 'on hold' || projectStatus === 'on hold';
    }
    if (filterStatusLower === 'at risk') {
      return projectStatus === 'at risk' || projectStatus === 'at risk';
    }
    
    return false;
  });

  // Sort projects
  const sortedProjects = [...statusFilteredProjects].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === 'oldest') {
      return new Date(a.createdAt) - new Date(b.createdAt);
    } else if (sortBy === 'progress-high') {
      return (b.progress || 0) - (a.progress || 0);
    } else if (sortBy === 'progress-low') {
      return (a.progress || 0) - (b.progress || 0);
    } else if (sortBy === 'name-asc') {
      return a.projectName?.localeCompare(b.projectName);
    } else if (sortBy === 'name-desc') {
      return b.projectName?.localeCompare(a.projectName);
    }
    return 0;
  });

  const handleCardClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
      </div>
    );
  }

  if (error && projects.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button onClick={loadProjects} className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-lg">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <DashboardHeader
        projects={projects}
        onCreateClick={() => setShowModal(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sortBy={sortBy}
        setSortBy={setSortBy}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Project Cards */}
      <div className="p-6">
        {sortedProjects.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-400">No projects found</p>
            <button 
              onClick={() => setShowModal(true)}
              className="mt-2 text-violet-600 hover:text-violet-700 font-medium"
            >
              Create your first project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
            {sortedProjects.map((project) => {
              const currentStage = stageStyles[project.stage] || stageStyles.Planning;
              const statusStyle = statusStyles[project.status] || statusStyles["On Track"];

              return (
                <div 
                  key={project.id}
                  onClick={() => handleCardClick(project.id)}
                  className="w-full max-w-[436px] aspect-[436/181] rounded-xl border border-gray-200 bg-white px-[19px] py-[15px] flex flex-col justify-between hover:shadow-lg transition-all cursor-pointer hover:border-violet-600 group"
                >
                  {/* Header - Project Name & Lead - Client */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-[#1F2937]">
                        {project.projectName}
                      </h2>
                      <p className="mt-1 text-[13px] text-[#6B7280]">
                        {project.leadName} - {project.client || project.companyName}
                      </p>
                    </div>

                    {/* Status & ID */}
                    <div className="flex items-center gap-2">
                      {project.status && (
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle}`}>
                          {project.status}
                        </span>
                      )}
                      <span className="text-xs text-gray-400 font-medium">
                        {project.id}
                      </span>
                    </div>
                  </div>

                  {/* Stage */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">Stage</span>
                    <span className={`rounded-full px-3 py-1 text-sm font-medium ${currentStage.badge}`}>
                      {project.stage}
                    </span>
                  </div>

                  {/* Progress */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-[8px] rounded-full bg-[#F3F4F6] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${currentStage.progress} transition-all duration-500`}
                        style={{ width: `${project.progress || 0}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-[#374151] min-w-[36px] text-right">
                      {project.progress || 0}%
                    </span>
                  </div>

                  {/* Footer - Last Activity */}
                  <p className="text-xs text-[#6B7280]">
                    {project.lastActivity 
                      ? `Last activity ${new Date(project.lastActivity).toLocaleDateString('en-US', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}`
                      : `Created ${project.createdDate || 'Recently'}`}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <CreateProjectModal
          onClose={handleCloseModal}
          loadProjects={handleProjectCreated}
        />
      )}
    </div>
  );
}

export default ProjectsPage;