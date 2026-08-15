import React from 'react';

export const Button = ({
  children,
  variant = 'primary', // 'primary' | 'accent' | 'secondary' | 'danger'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'accent':
        return 'clay-button-accent';
      case 'secondary':
        return 'clay-button-secondary';
      case 'danger':
        return 'clay-button-primary'; // Styled with danger override
      case 'primary':
      default:
        return 'clay-button-primary';
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return { padding: '0.5rem 1rem', fontSize: '0.875rem' };
      case 'lg':
        return { padding: '1rem 2.25rem', fontSize: '1.125rem' };
      case 'md':
      default:
        return {};
    }
  };

  const dangerStyle = variant === 'danger' ? { backgroundColor: 'var(--status-rejected)' } : {};

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{ ...getSizeStyle(), ...dangerStyle, opacity: disabled ? 0.6 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
      className={`${getVariantClass()} ${className}`}
      {...props}
    >
      {Icon && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />}
      {children}
    </button>
  );
};
