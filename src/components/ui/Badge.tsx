import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: ReactNode;
}

const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  className,
  icon,
}: BadgeProps) => {
  // Base classes (layout) are kept in Tailwind; color is handled via CSS variables/styles
  const baseClass = 'inline-flex items-center font-medium rounded-md transition-colors duration-200';
  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs' : size === 'lg' ? 'px-4 py-2 text-base' : 'px-3 py-1.5 text-sm';

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)', border: '1px solid var(--color-primary)' },
    secondary: { backgroundColor: 'var(--color-bg-alt)', color: 'var(--color-text-primary)', border: '1px solid var(--color-border)' },
    neutral: { backgroundColor: 'var(--color-bg-alt)', color: 'var(--color-text-primary)', border: '1px solid var(--color-border)' },
    success: { backgroundColor: '#ecfdf5', color: '#065f46', border: '1px solid #bbf7d0' },
    warning: { backgroundColor: '#fff7ed', color: '#92400e', border: '1px solid #ffedd5' },
    error: { backgroundColor: '#fff1f2', color: '#9f1239', border: '1px solid #fecaca' },
  };

  const appliedStyle = variantStyles[variant] || variantStyles.neutral;

  return (
    <span className={`${baseClass} ${sizeClass} ${className || ''}`} style={appliedStyle}>
      {icon && (
        <span className="mr-1.5 flex-shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
