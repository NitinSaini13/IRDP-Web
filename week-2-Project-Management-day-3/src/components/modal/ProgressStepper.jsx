function ProgressStepper({ step }) {
  const steps = [
    { id: 1, label: "Basic Details" },
    { id: 2, label: "Assign Team" },
    { id: 3, label: "Milestone" },
  ];

  return (
    <div className="px-6 pt-5 pb-3">
      <div className="flex items-center">
        {steps.map((s, index) => (
          <div key={s.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={`w-2.5 h-2.5 rounded-full ${step >= s.id ? 'bg-[#7C3AED]' : 'bg-gray-200'}`}></div>
              <span className={`text-[10px] mt-1.5 font-medium ${step >= s.id ? 'text-[#7C3AED]' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-[2px] mx-3 ${step > s.id ? 'bg-[#7C3AED]' : 'bg-gray-200'}`}></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressStepper;