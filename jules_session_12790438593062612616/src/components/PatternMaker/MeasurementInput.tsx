import React from 'react';
import { MeasurementData } from './templates';

interface Props {
  values: MeasurementData;
  onChange: (values: MeasurementData) => void;
}

const MeasurementInput: React.FC<Props> = ({ values, onChange }) => {
  const handleChange = (key: keyof MeasurementData, value: number) => {
    onChange({ ...values, [key]: value });
  };

  const fields: { key: keyof MeasurementData; label: string; min: number; max: number }[] = [
    { key: 'bust', label: 'Bust Circumference', min: 70, max: 130 },
    { key: 'waist', label: 'Waist Circumference', min: 50, max: 110 },
    { key: 'hips', label: 'Hips Circumference', min: 80, max: 140 },
    { key: 'height', label: 'Total Height', min: 140, max: 210 },
    { key: 'shoulderWidth', label: 'Shoulder Width', min: 30, max: 55 },
  ];

  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.key} className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              {field.label}
            </label>
            <span className="text-xs font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded-md">
              {values[field.key]} cm
            </span>
          </div>
          <div className="relative flex items-center">
            <input
              type="range"
              min={field.min}
              max={field.max}
              value={values[field.key]}
              onChange={(e) => handleChange(field.key, parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MeasurementInput;
