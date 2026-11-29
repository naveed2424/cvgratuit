import React from 'react';
import { EducationItem } from '../../types/resume';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface Props {
  education: EducationItem[];
  onChange: (updated: EducationItem[]) => void;
}

export const EducationSection: React.FC<Props> = ({ education, onChange }) => {
  const { ui, cv } = useLanguage();
  const ed = ui.editor.education;

  const handleAdd = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: ed.degreeLabel.replace(' *', ''),
      field: '',
      institution: ed.institutionLabel.replace(' *', ''),
      location: cv.coverLetter.defaultCity,
      year: '2024',
      details: ''
    };
    onChange([...education, newItem]);
  };

  const handleUpdate = (id: string, updates: Partial<EducationItem>) => {
    onChange(education.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleDelete = (id: string) => {
    onChange(education.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <span>{ed.heading}</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {ed.subheading}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-2xs transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{ed.addBtn}</span>
        </button>
      </div>

      <div className="space-y-4">
        {education.map((item, idx) => (
          <div
            key={item.id}
            className="p-4 bg-white border border-slate-200 rounded-xl space-y-3 relative shadow-2xs"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                {ed.itemLabel}{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-slate-400 hover:text-red-500 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ed.degreeLabel}
                </label>
                <input
                  type="text"
                  value={item.degree}
                  onChange={(e) => handleUpdate(item.id, { degree: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ed.institutionLabel}
                </label>
                <input
                  type="text"
                  value={item.institution}
                  onChange={(e) => handleUpdate(item.id, { institution: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ed.cityLabel}
                </label>
                <input
                  type="text"
                  value={item.location}
                  onChange={(e) => handleUpdate(item.id, { location: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ed.yearLabel}
                </label>
                <input
                  type="text"
                  value={item.year}
                  onChange={(e) => handleUpdate(item.id, { year: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {ed.detailsLabel}
                </label>
                <input
                  type="text"
                  value={item.details || ''}
                  onChange={(e) => handleUpdate(item.id, { details: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
