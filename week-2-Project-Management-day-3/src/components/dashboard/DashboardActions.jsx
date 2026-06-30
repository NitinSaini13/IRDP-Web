// src/components/dashboard/DashboardActions.jsx
import { ArrowUpDown, Check, Filter, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function DashboardActions({ 
  onCreateClick,
  sortBy,
  setSortBy,
  filterStatus,
  setFilterStatus
}) {
  const [showSort, setShowSort] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const sortRef = useRef(null);
  const filterRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setShowSort(false);
      }
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilter(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'progress-high', label: 'Progress: High to Low' },
    { value: 'progress-low', label: 'Progress: Low to High' },
    { value: 'name-asc', label: 'Name: A to Z' },
    { value: 'name-desc', label: 'Name: Z to A' },
  ];

  // Only 3 filter options: All Status, On Track, On Hold, At Risk
  const filterOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'On Track', label: 'On Track' },
    { value: 'On Hold', label: 'On Hold' },
    { value: 'At Risk', label: 'At Risk' },
  ];

  const getCurrentSortLabel = () => {
    const option = sortOptions.find(opt => opt.value === sortBy);
    return option ? option.label : 'Sort';
  };

  const getCurrentFilterLabel = () => {
    const option = filterOptions.find(opt => opt.value === filterStatus);
    return option ? option.label : 'Filter';
  };

  return (
    <div className="flex items-center gap-3">
      {/* Sort Dropdown */}
      <div className="relative" ref={sortRef}>
        <button 
          onClick={() => {
            setShowSort(!showSort);
            setShowFilter(false);
          }}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition text-sm ${
            sortBy !== 'newest' 
              ? 'border-violet-300 bg-violet-50 text-violet-700' 
              : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
          }`}
        >
          <ArrowUpDown size={16} className={sortBy !== 'newest' ? 'text-violet-600' : 'text-gray-600'} />
          <span>{getCurrentSortLabel()}</span>
        </button>

        {showSort && (
          <div className="absolute top-full mt-1 left-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setSortBy(option.value);
                  setShowSort(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-gray-50 transition ${
                  sortBy === option.value 
                    ? 'text-violet-700 bg-violet-50 font-medium' 
                    : 'text-gray-700'
                }`}
              >
                <span>{option.label}</span>
                {sortBy === option.value && (
                  <Check size={16} className="text-violet-600" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filter Dropdown */}
      <div className="relative" ref={filterRef}>
        <button 
          onClick={() => {
            setShowFilter(!showFilter);
            setShowSort(false);
          }}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition text-sm ${
            filterStatus !== 'all' 
              ? 'border-violet-300 bg-violet-50 text-violet-700' 
              : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
          }`}
        >
          <Filter size={16} className={filterStatus !== 'all' ? 'text-violet-600' : 'text-gray-600'} />
          <span>{getCurrentFilterLabel()}</span>
          {filterStatus !== 'all' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFilterStatus('all');
              }}
              className="ml-1 p-0.5 hover:bg-violet-200 rounded-full"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </button>

        {showFilter && (
          <div className="absolute top-full mt-1 left-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
              Filter by Status
            </div>
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setFilterStatus(option.value);
                  setShowFilter(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-gray-50 transition ${
                  filterStatus === option.value 
                    ? 'text-violet-700 bg-violet-50 font-medium' 
                    : 'text-gray-700'
                }`}
              >
                <span>{option.label}</span>
                {filterStatus === option.value && (
                  <Check size={16} className="text-violet-600" />
                )}
              </button>
            ))}
            {filterStatus !== 'all' && (
              <div className="border-t border-gray-100 mt-1 pt-1">
                <button
                  onClick={() => {
                    setFilterStatus('all');
                    setShowFilter(false);
                  }}
                  className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition text-left"
                >
                  Clear Filter
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create Button */}
      <button
        onClick={onCreateClick}
        className="flex items-center gap-2 px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-sm font-medium transition-colors"
      >
        <Plus size={18} />
        Create
      </button>
    </div>
  );
}

export default DashboardActions;