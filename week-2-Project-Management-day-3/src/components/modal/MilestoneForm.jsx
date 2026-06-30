import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

function MilestoneForm({ formData, setFormData }) {
  const [newMilestone, setNewMilestone] = useState({ name: '', description: '' });
  const [showAddMilestone, setShowAddMilestone] = useState(false);

  const addMilestone = () => {
    if (newMilestone.name) {
      const updatedMilestones = [...(formData.milestones || []), { 
        ...newMilestone, 
        id: Date.now(),
        status: 'Pending',
        progress: 0
      }];
      setFormData({ ...formData, milestones: updatedMilestones });
      setNewMilestone({ name: '', description: '' });
      setShowAddMilestone(false);
    }
  };

  const removeMilestone = (id) => {
    const updatedMilestones = (formData.milestones || []).filter(m => m.id !== id);
    setFormData({ ...formData, milestones: updatedMilestones });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-4 py-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-900">Milestones</h3>
        </div>
        <span className="text-xs text-gray-500">
          {(formData.milestones || []).length} milestones
        </span>
      </div>

      {/* Existing Milestones */}
      <div className="space-y-3">
        {(formData.milestones || []).map((milestone) => (
          <div key={milestone.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-medium text-gray-900">{milestone.name}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(milestone.status)}`}>
                    {milestone.status}
                  </span>
                </div>
                {milestone.description && (
                  <p className="text-xs text-gray-500 mt-1">{milestone.description}</p>
                )}
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#7C3AED] rounded-full transition-all"
                      style={{ width: `${milestone.progress || 0}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{milestone.progress || 0}%</span>
                </div>
              </div>
              <button 
                onClick={() => removeMilestone(milestone.id)}
                className="text-gray-400 hover:text-red-500 transition-colors ml-2"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Milestone */}
      {showAddMilestone ? (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1">
              Milestone Name
            </label>
            <input
              type="text"
              placeholder="Discovery & Research"
              value={newMilestone.name}
              onChange={(e) => setNewMilestone({ ...newMilestone, name: e.target.value })}
              className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              placeholder="Type milestone description here..."
              value={newMilestone.description}
              onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
              className="w-full h-[60px] border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
            ></textarea>
          </div>
          <div className="flex gap-2">
            <button
              onClick={addMilestone}
              className="flex-1 h-9 bg-[#7C3AED] text-white rounded-lg text-sm font-medium hover:bg-[#6D28D9]"
            >
              Add Milestone
            </button>
            <button
              onClick={() => setShowAddMilestone(false)}
              className="flex-1 h-9 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddMilestone(true)}
          className="w-full h-9 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:border-[#7C3AED] hover:bg-[#F3F0FF] transition-colors"
        >
          <Plus size={14} className="text-gray-400" />
          <span className="text-sm text-gray-600">Add Milestone</span>
        </button>
      )}
    </div>
  );
}

export default MilestoneForm;