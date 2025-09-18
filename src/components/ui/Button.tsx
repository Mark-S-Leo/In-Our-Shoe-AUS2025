import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    className = '', 
    variant = 'primary', 
    size = 'md', 
    loading = false, 
    fullWidth = false,
    disabled,
    ...props 
  }, ref) => {
    
    // Base styles - clean and modern
    const baseStyles = `
      inline-flex items-center justify-center font-semibold transition-all duration-200 
      focus:outline-none focus:ring-4 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed
      border border-transparent
    `;

    // Variant styles - professional NGO aesthetic
    const variantStyles = {
      primary: `
        bg-primary-500 text-white shadow-sm
        hover:bg-primary-600 hover:shadow-md
        focus:ring-primary-200
        disabled:bg-primary-300 disabled:hover:bg-primary-300
      `,
      secondary: `
        bg-white text-secondary-700 border-secondary-300 shadow-sm
        hover:bg-secondary-50 hover:border-secondary-400 hover:shadow-md
        focus:ring-secondary-200
        disabled:bg-secondary-50 disabled:text-secondary-400
      `,
      ghost: `
        bg-transparent text-secondary-700 border-transparent
        hover:bg-secondary-100 hover:text-secondary-900
        focus:ring-secondary-200
        disabled:text-secondary-400 disabled:hover:bg-transparent
      `,
      danger: `
        bg-error-500 text-white shadow-sm
        hover:bg-error-600 hover:shadow-md
        focus:ring-error-200
        disabled:bg-error-300 disabled:hover:bg-error-300
      `,
    };

    // Size styles - consistent spacing
    const sizeStyles = {
      sm: 'px-3 py-2 text-sm rounded-lg',
      md: 'px-4 py-2.5 text-sm rounded-lg',
      lg: 'px-6 py-3 text-base rounded-xl',
      xl: 'px-8 py-4 text-lg rounded-xl',
    };

    // Width styles
    const widthStyles = fullWidth ? 'w-full' : '';

    // Loading styles
    const loadingStyles = loading ? 'cursor-wait' : '';

    const combinedClassName = `
      ${baseStyles}
      ${variantStyles[variant]}
      ${sizeStyles[size]}
      ${widthStyles}
      ${loadingStyles}
      ${className}
    `.trim().replace(/\s+/g, ' ');

    return (
      <button
        ref={ref}
        className={combinedClassName}
        style={variant === 'primary' ? { backgroundColor: 'var(--color-primary)', color: 'var(--color-text-inverse)', borderColor: 'var(--color-primary)' } : undefined}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <div className="mr-2 animate-spin">
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
          </div>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;