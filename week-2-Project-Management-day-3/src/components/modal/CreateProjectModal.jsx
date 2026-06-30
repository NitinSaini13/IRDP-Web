// src/components/modal/CreateProjectModal.jsx
import { useState } from "react";
import ReactDOM from "react-dom";
import AssignTeamForm from "../modal/AssignTeamForm";
import BasicDetailsForm from "../modal/BasicDetailForm";
import MilestoneForm from "../modal/MilestoneForm";
import ModalFooter from "../modal/ModalFooter";
import ModalHeader from "../modal/ModalHeader";
import ProgressStepper from "../modal/ProgressStepper";
import SuccessModal from "../modal/SuccessModal";
import { createProject } from "../services/projectService";

function CreateProjectModal({ onClose, loadProjects }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [createdProjectName, setCreatedProjectName] = useState('');
  const [formData, setFormData] = useState({
    projectName: '',
    client: '',
    leadName: '',
    industry: '',
    service: '',
    projectType: '',
    description: '',
    startDate: '',
    targetDate: '',
    projectManager: { id: null, name: '', email: '' },
    pointOfContact: { id: null, name: '', email: '' },
    members: [],
    milestones: []
  });

  const handleNext = () => {
    if (step === 1) {
      if (!formData.projectName.trim()) {
        setError('Project name is required');
        return;
      }
      if (!formData.industry) {
        setError('Industry is required');
        return;
      }
      if (!formData.service) {
        setError('Service is required');
        return;
      }
      setError(null);
    }
    
    if (step === 2) {
      if (!formData.client?.trim()) {
        setError('Client name is required');
        return;
      }
      if (!formData.leadName?.trim()) {
        setError('Lead name is required');
        return;
      }
      if (!formData.projectManager?.name) {
        setError('Project manager is required');
        return;
      }
      if (!formData.pointOfContact?.name) {
        setError('Point of contact is required');
        return;
      }
      setError(null);
    }
    
    if (step < 3) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
      setError(null);
    }
  };

  const handleCreate = async () => {
    console.log('🚀 Create button clicked');
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Send formData directly - createProject will handle ID generation
      console.log('📤 Sending to createProject...');
      
      const createdProject = await createProject(formData);
      console.log('✅ Project created with ID:', createdProject?.id);
      
      // Save project name for success modal
      setCreatedProjectName(createdProject?.projectName || formData.projectName);
      
      // Show success modal
      setShowSuccess(true);
      
    } catch (error) {
      console.error('❌ Error creating project:', error);
      setError(error.message || 'Failed to create project. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = async () => {
    console.log('🔚 Success modal closing...');
    setShowSuccess(false);
    
    // Refresh projects list to show the new card
    if (loadProjects) {
      console.log('🔄 Refreshing projects list...');
      await loadProjects();
    }
    
    // Close the parent modal
    if (onClose) {
      onClose();
    }
  };

  // If success modal should show, render it via portal
  if (showSuccess) {
    console.log('📱 Rendering success modal');
    return ReactDOM.createPortal(
      <SuccessModal 
        onClose={handleSuccessClose}
        projectName={createdProjectName}
      />,
      document.body
    );
  }

  // Render main create modal
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="w-[700px] bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh]">
        <ModalHeader onClose={onClose} />
        <ProgressStepper step={step} />
        
        {error && (
          <div className="mx-6 mt-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="px-6 py-3 overflow-y-auto max-h-[calc(90vh-200px)]">
          {step === 1 && (
            <BasicDetailsForm formData={formData} setFormData={setFormData} />
          )}
          {step === 2 && (
            <AssignTeamForm formData={formData} setFormData={setFormData} />
          )}
          {step === 3 && (
            <MilestoneForm formData={formData} setFormData={setFormData} />
          )}
        </div>

        <ModalFooter
          step={step}
          onClose={onClose}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onCreate={handleCreate}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}

export default CreateProjectModal;