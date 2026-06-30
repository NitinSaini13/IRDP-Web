// src/components/modal/ModalFooter.jsx
function ModalFooter({ step, onClose, onPrevious, onNext, onCreate, isSubmitting }) {
  return (
    <div className="border-t border-gray-100 px-6 py-3 flex gap-3 bg-gray-50/50">
      {step === 1 ? (
        <>
          <button
            onClick={onClose}
            className="flex-1 h-9 border border-gray-200 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={onNext}
            className="flex-1 h-9 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-lg font-medium text-sm transition-colors shadow-sm"
          >
            Next
          </button>
        </>
      ) : step === 2 ? (
        <>
          <button
            onClick={onPrevious}
            className="flex-1 h-9 border border-gray-200 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors text-gray-700"
          >
            Previous
          </button>
          <button
            onClick={onNext}
            className="flex-1 h-9 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-lg font-medium text-sm transition-colors shadow-sm"
          >
            Next
          </button>
        </>
      ) : (
        <>
          <button
            onClick={onPrevious}
            className="flex-1 h-9 border border-gray-200 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors text-gray-700"
          >
            Previous
          </button>
          <button
            onClick={onCreate}
            disabled={isSubmitting}
            className="flex-1 h-9 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-sm transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Project'}
          </button>
        </>
      )}
    </div>
  );
}

export default ModalFooter;