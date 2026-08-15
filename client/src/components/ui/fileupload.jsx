import React, { useState } from 'react';
import { UploadCloud, CheckCircle, FileText, X } from 'lucide-react';
import { Button } from './button';

export const FileUpload = ({
  label,
  description,
  accept = '.pdf,.png,.jpg,.jpeg',
  onFileSelect,
  existingFile,
  required = false
}) => {
  const [file, setFile] = useState(existingFile || null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selected = e.dataTransfer.files[0];
      setFile(selected);
      if (onFileSelect) onFileSelect(selected);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      if (onFileSelect) onFileSelect(selected);
    }
  };

  const handleRemove = () => {
    setFile(null);
    if (onFileSelect) onFileSelect(null);
  };

  return (
    <div style={{ width: '100%', marginBottom: '1.25rem' }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontWeight: 600,
            fontSize: '0.95rem',
            color: 'var(--forest-green-base)',
            marginBottom: '0.5rem'
          }}
        >
          {label} {required && <span style={{ color: 'var(--burnt-orange-base)' }}>*</span>}
        </label>
      )}

      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="clay-card-subtle"
          style={{
            border: isDragging ? '2px dashed var(--burnt-orange-base)' : '2px dashed rgba(30, 58, 43, 0.25)',
            padding: '1.75rem 1.5rem',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: isDragging ? 'var(--warm-beige-light)' : 'var(--sand-light)',
            transition: 'all 0.2s ease'
          }}
          onClick={() => document.getElementById(`file-input-${label}`).click()}
        >
          <input
            id={`file-input-${label}`}
            type="file"
            accept={accept}
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              backgroundColor: 'var(--warm-beige-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 0.75rem auto',
              color: 'var(--burnt-orange-base)',
              boxShadow: 'inset 2px 2px 4px rgba(255,255,255,0.7), inset -2px -2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <UploadCloud size={26} />
          </div>
          <p style={{ fontWeight: 600, color: 'var(--forest-green-base)', marginBottom: '0.25rem' }}>
            Click to upload or drag & drop document
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>
            {description || 'Supports PDF, PNG, JPG (Max 5MB)'}
          </p>
        </div>
      ) : (
        <div
          className="clay-card-subtle"
          style={{
            padding: '1rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--warm-beige-light)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--forest-green-base)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <FileText size={20} />
            </div>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--forest-green-base)' }}>
                {file.name || (typeof file === 'string' ? file : 'Uploaded Document.pdf')}
              </p>
              <span className="clay-badge clay-badge-forest" style={{ fontSize: '0.7rem' }}>
                <CheckCircle size={12} /> Ready for verification
              </span>
            </div>
          </div>
          <button
            onClick={handleRemove}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--status-rejected)',
              padding: '0.4rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};
