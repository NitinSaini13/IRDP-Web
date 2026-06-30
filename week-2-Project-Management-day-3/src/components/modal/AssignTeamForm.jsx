// src/components/modal/AssignTeamForm.jsx
import { ChevronDown, Plus, User, Users, X } from "lucide-react";
import { useState } from "react";

function AssignTeamForm({ formData, setFormData }) {
  const [newMember, setNewMember] = useState({ name: '', email: '' });
  const [showAddMember, setShowAddMember] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const addTeamMember = () => {
    if (newMember.name && newMember.email) {
      const newMemberObj = {
        id: Date.now(),
        name: newMember.name,
        email: newMember.email,
        avatar: ''
      };
      const updatedMembers = [...(formData.members || []), newMemberObj];
      setFormData({ ...formData, members: updatedMembers });
      setNewMember({ name: '', email: '' });
      setShowAddMember(false);
    }
  };

  const removeTeamMember = (id) => {
    const updatedMembers = (formData.members || []).filter(member => member.id !== id);
    setFormData({ ...formData, members: updatedMembers });
  };

  // Sample users for dropdowns
  const availableManagers = [
    { id: 1, name: 'Nitin Saini', email: 'nitin@company.com' },
    { id: 2, name: 'Rahul Sharma', email: 'rahul@company.com' },
    { id: 3, name: 'Priya Verma', email: 'priya@company.com' },
    { id: 4, name: 'Amit Singh', email: 'amit@company.com' },
    { id: 5, name: 'Rohit Kumar', email: 'rohit@company.com' },
  ];

  const availableContacts = [
    { id: 1, name: 'Nitin Saini', email: 'nitin@company.com' },
    { id: 2, name: 'Rahul Sharma', email: 'rahul@company.com' },
    { id: 3, name: 'Priya Verma', email: 'priya@company.com' },
    { id: 4, name: 'Amit Singh', email: 'amit@company.com' },
    { id: 5, name: 'Rohit Kumar', email: 'rohit@company.com' },
  ];

  return (
    <div className="space-y-4 py-4">
      <div className="flex items-center gap-2 mb-2">
        <Users size={18} className="text-[#7C3AED]" />
        <h3 className="text-sm font-semibold text-gray-900">Assign Team Members</h3>
      </div>

      {/* Client Name */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Client Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="client"
          value={formData.client || ''}
          onChange={handleChange}
          placeholder="Enter client name"
          className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors"
        />
      </div>

      {/* Lead Name */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Lead Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="leadName"
          value={formData.leadName || ''}
          onChange={handleChange}
          placeholder="Enter lead name"
          className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors"
        />
      </div>

      {/* Project Manager - Save as string */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Project Manager <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            value={formData.projectManager?.name || ''}
            onChange={(e) => {
              const selected = availableManagers.find(m => m.name === e.target.value);
              if (selected) {
                // Store as object in form, will be converted to string when saving
                setFormData({
                  ...formData,
                  projectManager: {
                    id: selected.id,
                    name: selected.name,
                    email: selected.email
                  }
                });
              }
            }}
            className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm appearance-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors bg-white"
          >
            <option value="">Select Project Manager</option>
            {availableManagers.map(manager => (
              <option key={manager.id} value={manager.name}>
                {manager.name} ({manager.email})
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Point of Contact - Save as string */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Point of Contact <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            value={formData.pointOfContact?.name || ''}
            onChange={(e) => {
              const selected = availableContacts.find(c => c.name === e.target.value);
              if (selected) {
                // Store as object in form, will be converted to string when saving
                setFormData({
                  ...formData,
                  pointOfContact: {
                    id: selected.id,
                    name: selected.name,
                    email: selected.email
                  }
                });
              }
            }}
            className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm appearance-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors bg-white"
          >
            <option value="">Select Point of Contact</option>
            {availableContacts.map(contact => (
              <option key={contact.id} value={contact.name}>
                {contact.name} ({contact.email})
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Team Members */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Team Members
        </label>
        <div className="space-y-2">
          {(formData.members || []).map((member) => (
            <div key={member.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-8 h-8 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
                {member.avatar ? (
                  <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full" />
                ) : (
                  <User size={14} className="text-[#7C3AED]" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{member.name}</p>
                <p className="text-xs text-gray-500">{member.email}</p>
              </div>
              <button 
                onClick={() => removeTeamMember(member.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}

          {showAddMember ? (
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
              <input
                type="text"
                placeholder="Name"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
              />
              <input
                type="email"
                placeholder="Email"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
              />
              <div className="flex gap-2">
                <button
                  onClick={addTeamMember}
                  className="flex-1 h-9 bg-[#7C3AED] text-white rounded-lg text-sm font-medium hover:bg-[#6D28D9]"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowAddMember(false)}
                  className="flex-1 h-9 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddMember(true)}
              className="w-full h-9 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center gap-2 hover:border-[#7C3AED] hover:bg-[#F3F0FF] transition-colors"
            >
              <Plus size={14} className="text-gray-400" />
              <span className="text-sm text-gray-600">Add Team Member</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default AssignTeamForm;