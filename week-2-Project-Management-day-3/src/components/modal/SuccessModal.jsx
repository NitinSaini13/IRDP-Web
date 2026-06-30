// src/components/modal/SuccessModal.jsx
import { Check } from "lucide-react";

export default function SuccessModal({ onClose, projectName }) {
  const handleDone = () => {
    console.log('Done button clicked');
    if (onClose) {
      onClose();
    }
  };

  const handleViewProject = () => {
    console.log('View Project button clicked');
    if (onClose) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => {
        // Close modal when clicking backdrop
        if (e.target === e.currentTarget) {
          handleDone();
        }
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        {/* Success icon */}
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <Check className="h-6 w-6 text-green-600" strokeWidth={3} />
        </div>

        {/* Title */}
        <h2 className="mb-2 text-xl font-semibold text-gray-900">
          {projectName 
            ? `"${projectName}" created successfully` 
            : "Project created successfully"
          }
        </h2>

        {/* Description */}
        <p className="mb-6 text-[15px] leading-relaxed text-gray-500">
          The project has been created and assigned to the selected Project
          Manager and POC. Team setup and sprint planning can begin once the
          project structure is finalized.
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleDone}
            className="flex-1 rounded-xl border border-gray-200 bg-white py-3 text-[15px] font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-50 hover:border-gray-300 active:scale-95 active:bg-gray-100"
          >
            Done
          </button>
          <button
            type="button"
            onClick={handleViewProject}
            className="flex-1 rounded-xl bg-violet-600 py-3 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-200 active:scale-95 active:bg-violet-800"
          >
            View Project
          </button>
        </div>
      </div>
    </div>
  );
}