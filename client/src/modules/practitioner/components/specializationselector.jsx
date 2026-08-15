import React from 'react';
import { Check } from 'lucide-react';

export const SPECIALIZATION_OPTIONS = [
  'Ayurveda & Panchakarma',
  'Yoga & Meditation',
  'Acupuncture & TCM',
  'Naturopathy',
  'Sound & Vibration Healing',
  'Homeopathy',
  'Reiki & Energy Work',
  'Craniosacral Therapy',
  'Herbal & Phytotherapy',
  'Holistic Nutrition'
];

export const SpecializationSelector = ({ selected = [], onChange, label = 'Select Therapy Specializations' }) => {
  const toggleSpecialization = (item) => {
    if (selected.includes(item)) {
      onChange(selected.filter((s) => s !== item));
    } else {
      onChange([...selected, item]);
    }
  };

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontWeight: 600,
            fontSize: '0.925rem',
            color: 'var(--forest-green-base)',
            marginBottom: '0.6rem'
          }}
        >
          {label} <span style={{ color: 'var(--burnt-orange-base)' }}>*</span>
        </label>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
        {SPECIALIZATION_OPTIONS.map((item) => {
          const isSelected = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggleSpecialization(item)}
              className={isSelected ? 'clay-badge clay-badge-orange' : 'clay-badge clay-badge-sand'}
              style={{
                cursor: 'pointer',
                padding: '0.55rem 1rem',
                fontSize: '0.85rem',
                border: 'none',
                transition: 'all 0.2s ease',
                transform: isSelected ? 'scale(1.04)' : 'scale(1)'
              }}
            >
              {isSelected && <Check size={14} />}
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
};
