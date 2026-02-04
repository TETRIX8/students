import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface StudentCardProps {
  name: string;
  characteristic: string;
}

export default function StudentCard({ name, characteristic }: StudentCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-6 py-4 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 border border-slate-200 rounded-lg transition-all duration-300 ease-out hover:shadow-md hover:border-slate-300 active:scale-98"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-950 transition-colors">
            {name}
          </h3>
          <ChevronDown
            size={24}
            className={`text-slate-600 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="mt-2 px-6 py-4 bg-white border border-slate-200 rounded-lg shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <p className="text-slate-700 leading-relaxed text-base">
            {characteristic}
          </p>
        </div>
      )}
    </div>
  );
}
