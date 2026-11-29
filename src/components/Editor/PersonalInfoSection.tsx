import React, { useState } from 'react';
import { PersonalInfo } from '../../types/resume';
import { User, Mail, Phone, MapPin, Car, Globe, Linkedin, Sparkles, Image, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface Props {
  info: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
  onGenerateAiSummary?: (jobTitle: string, current: string) => Promise<string | void>;
}

export const PersonalInfoSection: React.FC<Props> = ({ info, onChange, onGenerateAiSummary }) => {
  const { ui } = useLanguage();
  const p = ui.editor.personal;
  const [loadingAi, setLoadingAi] = useState(false);

  const handleChange = (field: keyof PersonalInfo, value: any) => {
    onChange({ ...info, [field]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange('photoUrl', reader.result as string);
        handleChange('showPhoto', true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiClick = async () => {
    if (!onGenerateAiSummary) return;
    setLoadingAi(true);
    try {
      const result = await onGenerateAiSummary(info.title, info.summary);
      if (result) {
        handleChange('summary', result);
      }
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          <span>{p.heading}</span>
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {p.subheading}
        </p>
      </div>

      {/* Titre & Nom */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{p.firstName}</label>
          <input
            type="text"
            value={info.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{p.lastName}</label>
          <input
            type="text"
            value={info.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">{p.jobTitle}</label>
        <input
          type="text"
          value={info.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white font-medium text-slate-900"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          {p.jobTitleTip}
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-slate-400" />
            <span>{p.email}</span>
          </label>
          <input
            type="email"
            value={info.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span>{p.phone}</span>
          </label>
          <input
            type="tel"
            value={info.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
      </div>

      {/* Localisation & Mobilité */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{p.postalCode}</label>
          <input
            type="text"
            value={info.postalCode}
            onChange={(e) => handleChange('postalCode', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{p.city}</label>
          <input
            type="text"
            value={info.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{p.country}</label>
          <input
            type="text"
            value={info.country}
            onChange={(e) => handleChange('country', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <Car className="w-3.5 h-3.5 text-slate-400" />
            <span>{p.license}</span>
          </label>
          <input
            type="text"
            value={info.drivingLicense}
            onChange={(e) => handleChange('drivingLicense', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
      </div>

      {/* Réseaux & Liens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <Linkedin className="w-3.5 h-3.5 text-blue-600" />
            <span>{p.linkedin}</span>
          </label>
          <input
            type="text"
            value={info.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{p.website}</span>
          </label>
          <input
            type="text"
            value={info.website}
            onChange={(e) => handleChange('website', e.target.value)}
            className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
          />
        </div>
      </div>

      {/* Photo de profil */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image className="w-4 h-4 text-slate-600" />
            <span className="text-xs font-bold text-slate-800">{p.photoTitle}</span>
          </div>
          <button
            type="button"
            onClick={() => handleChange('showPhoto', !info.showPhoto)}
            className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium transition ${
              info.showPhoto ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'
            }`}
          >
            {info.showPhoto ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{info.showPhoto ? p.photoVisible : p.photoHidden}</span>
          </button>
        </div>

        {info.showPhoto && (
          <div className="flex items-center gap-4 pt-1">
            {info.photoUrl ? (
              <img
                src={info.photoUrl}
                alt={`${info.firstName} ${info.lastName}`}
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-xs"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 text-xs">
                Photo
              </div>
            )}
            <div className="flex-1">
              <label className="inline-block cursor-pointer px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-700 shadow-2xs transition">
                {p.choosePhoto}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              <p className="text-[10.5px] text-slate-400 mt-1">
                {p.photoTip}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Accroche / Profil */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-700">
            {p.summaryLabel}
          </label>
          <button
            type="button"
            onClick={handleAiClick}
            disabled={loadingAi}
            className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition cursor-pointer"
          >
            {loadingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-blue-600" />}
            <span>{loadingAi ? p.aiGenerating : p.aiOptimize}</span>
          </button>
        </div>
        <textarea
          rows={4}
          value={info.summary}
          onChange={(e) => handleChange('summary', e.target.value)}
          className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white leading-relaxed"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          {p.summaryTip}
        </p>
      </div>
    </div>
  );
};
