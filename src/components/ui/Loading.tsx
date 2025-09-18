import { HTMLAttributes } from 'react';

interface LoadingProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'pulse' | 'bouncing';
  text?: string;
  fullScreen?: boolean;
}

const Loading = ({ 
  size = 'md', 
  variant = 'spinner',
  text,
  fullScreen = false,
  className = '',
  ...props 
}: LoadingProps) => {
  // Size classes
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  // Spinner component
  const Spinner = () => (
    <div 
      className={`
        ${sizeClasses[size]} 
        border-4 border-[color:var(--color-border)] border-t-[color:var(--color-primary)] 
        rounded-full animate-spin
      `}
      role="status"
      aria-label="Loading"
    />
  );

  // Dots component with bouncy animation
  const Dots = () => (
    <div className="flex space-x-2" role="status" aria-label="Loading">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`
            ${size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-5 h-5'}
            bg-gradient-to-r from-primary-500 to-accent-500 
            rounded-full animate-bounce
          `}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );

  // Pulse component
  const Pulse = () => (
    <div 
      className={`
        ${sizeClasses[size]} 
        bg-gradient-to-r from-primary-400 to-accent-400 
        rounded-full animate-pulse opacity-75
      `}
      role="status"
      aria-label="Loading"
    />
  );

  // Bouncing shoes component (themed for InOurShoes)
  const BouncingShoes = () => (
    <div className="flex space-x-3" role="status" aria-label="Loading">
      {['👟', '🥿', '👞'].map((shoe, i) => (
        <div
          key={i}
          className={`
            ${textSizeClasses[size]}
            animate-bounce
          `}
          style={{ animationDelay: `${i * 0.2}s` }}
        >
          {shoe}
        </div>
      ))}
    </div>
  );

  // Select loading variant
  const renderLoadingElement = () => {
    switch (variant) {
      case 'dots':
        return <Dots />;
      case 'pulse':
        return <Pulse />;
      case 'bouncing':
        return <BouncingShoes />;
      default:
        return <Spinner />;
    }
  };

  const content = (
    <div 
      className={`
        flex flex-col items-center justify-center space-y-4
        ${fullScreen ? 'min-h-screen' : ''}
        ${className}
      `}
      {...props}
      style={ fullScreen ? { backgroundColor: 'var(--color-bg)' } : undefined }
    >
      {renderLoadingElement()}
      
      {text && (
        <p 
          className={`
            ${textSizeClasses[size]} 
            font-medium animate-pulse
          `}
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {text}
        </p>
      )}
    </div>
  );

  return content;
};

// Loading overlay component for covering content
export const LoadingOverlay = ({ 
  isVisible, 
  text = "Loading...", 
  variant = 'spinner',
  className = '' 
}: {
  isVisible: boolean;
  text?: string;
  variant?: LoadingProps['variant'];
  className?: string;
}) => {
  if (!isVisible) return null;

  return (
    <div 
      className={`
        fixed inset-0 bg-white bg-opacity-90 backdrop-blur-sm 
        flex items-center justify-center z-50
        ${className}
      `}
    >
      <Loading variant={variant} text={text} size="lg" />
    </div>
  );
};

// Skeleton loader for content placeholders
export const SkeletonLoader = ({ 
  lines = 3, 
  className = '' 
}: { 
  lines?: number; 
  className?: string; 
}) => (
  <div className={`space-y-3 ${className}`} role="status" aria-label="Loading content">
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className={`
          h-4 bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 
          rounded-lg animate-pulse
          ${i === lines - 1 ? 'w-3/4' : 'w-full'}
        `}
        style={{ animationDelay: `${i * 0.1}s` }}
      />
    ))}
  </div>
);

export default Loading;
