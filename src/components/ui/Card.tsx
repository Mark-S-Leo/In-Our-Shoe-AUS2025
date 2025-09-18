import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'sm' | 'md' | 'lg';
  rounded?: 'md' | 'lg' | 'xl';
}

const Card = ({
  children,
  className,
  hover = false,
  interactive = false,
  padding = 'md',
  shadow = 'md',
  rounded = 'xl',
}: CardProps) => {
  const cardClasses = clsx(
    'transition-all duration-200',
    // Rounded corners
    {
      'rounded-md': rounded === 'md',
      'rounded-lg': rounded === 'lg',
      'rounded-xl': rounded === 'xl',
    },
    // Padding
    {
      'p-4': padding === 'sm',
      'p-6': padding === 'md',
      'p-8': padding === 'lg',
    },
    // Shadow
    {
      'shadow-sm': shadow === 'sm',
      'shadow-md': shadow === 'md',
      'shadow-lg': shadow === 'lg',
    },
    // Hover / interactive
    {
      'hover:shadow-lg hover:border-primary-300': hover,
      'cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2': interactive,
    },
    className
  );

  const Component = (interactive ? 'button' : 'div') as any;

  const style: React.CSSProperties = {
    backgroundColor: 'var(--color-bg-alt)',
    border: '1px solid var(--color-border)'
  };

  return (
    <Component className={cardClasses} style={style} tabIndex={interactive ? 0 : undefined}>
      {children}
    </Component>
  );
};

export default Card;
