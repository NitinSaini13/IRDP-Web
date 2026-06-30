// src/components/modal/BasicDetailsForm.jsx
import { Calendar, ChevronDown } from "lucide-react";

function BasicDetailsForm({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="space-y-3">
      {/* Project Name */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Project Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="projectName"
          value={formData.projectName || ''}
          onChange={handleChange}
          placeholder="Enter project name"
          className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors"
        />
      </div>

      {/* Industry */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Industry <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            name="industry"
            value={formData.industry || ''}
            onChange={handleChange}
            className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm appearance-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors bg-white"
          >
            <option value="">Select Industry</option>
            <option value="Technology">Technology</option>
            <option value="Retail">Retail</option>
            <option value="Finance">Finance</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Manufacturing">Manufacturing</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Service */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Service <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            name="service"
            value={formData.service || ''}
            onChange={handleChange}
            className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm appearance-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors bg-white"
          >
            <option value="">Select Service</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile Development">Mobile Development</option>
            <option value="Product Design">Product Design</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Consulting">Consulting</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Project Type */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Project Type
        </label>
        <input
          type="text"
          name="projectType"
          value={formData.projectType || ''}
          onChange={handleChange}
          placeholder="e.g., Internal, Client, AI Enterprise Product"
          className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Project Description
        </label>
        <textarea
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          placeholder="Type more about this project"
          className="w-full h-[60px] border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors"
        ></textarea>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <div className="relative">
            <input
              type="date"
              name="startDate"
              value={formData.startDate || ''}
              onChange={handleChange}
              className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors [&::-webkit-calendar-picker-indicator]:opacity-50"
            />
            <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-medium text-gray-700 mb-1">
            Target Delivery Date
          </label>
          <div className="relative">
            <input
              type="date"
              name="targetDate"
              value={formData.targetDate || ''}
              onChange={handleChange}
              className="w-full h-9 border border-gray-200 rounded-lg px-3 text-sm outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-colors [&::-webkit-calendar-picker-indicator]:opacity-50"
            />
            <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasicDetailsForm;