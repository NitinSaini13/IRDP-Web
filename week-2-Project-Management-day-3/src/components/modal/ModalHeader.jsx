import { Plus, X } from "lucide-react";

function ModalHeader({ onClose }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#F3F0FF] flex items-center justify-center">
          <Plus size={18} className="text-[#7C3AED]" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">Create Project</h2>
      </div>
      <button onClick={onClose} className="hover:bg-gray-100 rounded-full p-1 transition-colors">
        <X size={18} className="text-gray-400 hover:text-gray-600" />
      </button>
    </div>
  );
}

export default ModalHeader;