// src/services/projectService.js
import api from "./api";

// Generate sequential IDs like P-1, P-2, P-3
const generateProjectId = async () => {
  try {
    const response = await api.get("/projects");
    const projects = response.data || [];
    
    let maxNumber = 0;
    projects.forEach(project => {
      if (project.id && typeof project.id === 'string') {
        // Handle both "P-1" and "1" formats
        let num;
        if (project.id.startsWith('P-')) {
          num = parseInt(project.id.split('-')[1]);
        } else {
          num = parseInt(project.id);
        }
        
        if (!isNaN(num) && num > maxNumber) {
          maxNumber = num;
        }
      }
    });
    
    const newId = `P-${maxNumber + 1}`;
    console.log('✅ Generated new project ID:', newId);
    return newId;
  } catch (error) {
    console.error('Error generating ID:', error);
    // Fallback: use timestamp-based ID but still in P- format
    const fallbackId = `P-${Date.now()}`;
    console.log('⚠️ Using fallback ID:', fallbackId);
    return fallbackId;
  }
};

export const getProjects = async () => {
  try {
    const response = await api.get("/projects");
    console.log('📋 Fetched projects:', response.data?.length || 0, 'projects');
    return response.data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

export const getProjectById = async (id) => {
  try {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching project ${id}:`, error);
    throw error;
  }
};

export const createProject = async (projectData) => {
  try {
    // Generate new sequential ID
    const newId = await generateProjectId();
    console.log('🆕 Generated new project ID:', newId);
    
    const newProject = {
      id: newId,
      projectName: projectData.projectName || '',
      client: projectData.client || '',
      companyName: projectData.client || '',
      leadName: projectData.leadName || '',
      industry: projectData.industry || '',
      service: projectData.service || '',
      projectType: projectData.projectType || '',
      description: projectData.description || '',
      startDate: projectData.startDate || '',
      targetDate: projectData.targetDate || '',
      projectManager: typeof projectData.projectManager === 'object' 
        ? projectData.projectManager?.name || ''
        : projectData.projectManager || '',
      pointOfContact: typeof projectData.pointOfContact === 'object'
        ? projectData.pointOfContact?.name || ''
        : projectData.pointOfContact || '',
      members: projectData.members || [],
      milestones: projectData.milestones || [],
      stage: 'Planning',
      status: 'On track',
      progress: 0,
      createdDate: new Date().toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      lastActivity: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    console.log('📤 Creating project with data:', {
      id: newProject.id,
      projectName: newProject.projectName,
      client: newProject.client,
      leadName: newProject.leadName
    });
    
    const response = await api.post("/projects", newProject);
    console.log('✅ Project created successfully:', response.data);
    
    // Return the complete created project with its ID
    return response.data;
  } catch (error) {
    console.error('❌ Error creating project:', error);
    throw error;
  }
};

export const updateProject = async (id, project) => {
  const response = await api.put(`/projects/${id}`, {
    ...project,
    updatedAt: new Date().toISOString()
  });
  return response.data;
};

export const deleteProject = async (id) => {
  await api.delete(`/projects/${id}`);
};

export const projectService = {
  getAll: getProjects,
  getById: getProjectById,
  create: createProject,
  update: updateProject,
  delete: deleteProject,
};