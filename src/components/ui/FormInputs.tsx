import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';

// Base input styles with cartoony design
// Note: We keep layout classes in Tailwind but apply color-related styles via CSS variables so dark mode works.
const baseInputStyles = `
  w-full px-4 py-3 rounded-xl border-2
  transition-all duration-200 ease-in-out
  focus:outline-none hover:shadow-sm
`;

const errorInputStyles = `
  border-red-300 focus:border-red-500 focus:ring-red-100
  bg-red-50
`;

interface BaseInputProps {
  label?: string;
  error?: string;
  helper?: string;
  required?: boolean;
  id?: string;
}

// Input Component
interface InputProps extends InputHTMLAttributes<HTMLInputElement>, BaseInputProps {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, required, id, className = '', ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={inputId}
            className="flex items-center text-sm font-medium text-neutral-700"
          >
            <span className="mr-1">📝</span>
            {label}
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className={`
            ${baseInputStyles}
            ${error ? errorInputStyles : ''}
            ${className}
          `}
          style={{ backgroundColor: 'var(--color-bg-alt)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined
          }
          {...props}
        />
        
        {error && (
          <p 
            id={`${inputId}-error`}
            className="text-sm text-red-600 flex items-center space-x-1"
            role="alert"
          >
            <span>❌</span>
            <span>{error}</span>
          </p>
        )}
        
        {helper && !error && (
          <p 
            id={`${inputId}-helper`}
            className="text-sm text-neutral-500 flex items-center space-x-1"
          >
            <span>💡</span>
            <span>{helper}</span>
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

// Textarea Component
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, BaseInputProps {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helper, required, id, className = '', rows = 4, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={textareaId}
            className="flex items-center text-sm font-medium text-neutral-700"
          >
            <span className="mr-1">📄</span>
            {label}
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={`
            ${baseInputStyles}
            ${error ? errorInputStyles : ''}
            resize-y min-h-[100px]
            ${className}
          `}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error ? `${textareaId}-error` : helper ? `${textareaId}-helper` : undefined
          }
          {...props}
        />
        
        {error && (
          <p 
            id={`${textareaId}-error`}
            className="text-sm text-red-600 flex items-center space-x-1"
            role="alert"
          >
            <span>❌</span>
            <span>{error}</span>
          </p>
        )}
        
        {helper && !error && (
          <p 
            id={`${textareaId}-helper`}
            className="text-sm text-neutral-500 flex items-center space-x-1"
          >
            <span>💡</span>
            <span>{helper}</span>
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

// Select Component
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<InputHTMLAttributes<HTMLSelectElement>, 'children'>, BaseInputProps {
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helper, required, id, options, placeholder, className = '', ...props }, ref) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="space-y-2">
        {label && (
          <label 
            htmlFor={selectId}
            className="flex items-center text-sm font-medium text-neutral-700"
          >
            <span className="mr-1">📋</span>
            {label}
            {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
          </label>
        )}
        
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={`
              ${baseInputStyles}
              ${error ? errorInputStyles : ''}
              appearance-none cursor-pointer pr-10
              ${className}
            `}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={
              error ? `${selectId}-error` : helper ? `${selectId}-helper` : undefined
            }
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option 
                key={option.value} 
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          
          {/* Custom dropdown arrow */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-neutral-400 text-lg">▼</span>
          </div>
        </div>
        
        {error && (
          <p 
            id={`${selectId}-error`}
            className="text-sm text-red-600 flex items-center space-x-1"
            role="alert"
          >
            <span>❌</span>
            <span>{error}</span>
          </p>
        )}
        
        {helper && !error && (
          <p 
            id={`${selectId}-helper`}
            className="text-sm text-neutral-500 flex items-center space-x-1"
          >
            <span>💡</span>
            <span>{helper}</span>
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

// Checkbox Component
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>, BaseInputProps {
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, helper, description, required, id, className = '', ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="space-y-2">
        <div className="flex items-start space-x-3">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className={`
              w-5 h-5 mt-0.5 rounded-md border-2 border-neutral-300
              text-primary-600 focus:ring-4 focus:ring-primary-100 focus:ring-offset-0
              transition-colors duration-200
              ${error ? 'border-red-300' : ''}
              ${className}
            `}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={
              error ? `${checkboxId}-error` : 
              helper ? `${checkboxId}-helper` : 
              description ? `${checkboxId}-description` : undefined
            }
            {...props}
          />
          
          <div className="flex-1">
            {label && (
              <label 
                htmlFor={checkboxId}
                className="flex items-center text-sm font-medium text-neutral-700 cursor-pointer"
              >
                <span className="mr-1">✅</span>
                {label}
                {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
              </label>
            )}
            
            {description && (
              <p 
                id={`${checkboxId}-description`}
                className="text-sm text-neutral-600 mt-1"
              >
                {description}
              </p>
            )}
          </div>
        </div>
        
        {error && (
          <p 
            id={`${checkboxId}-error`}
            className="text-sm text-red-600 flex items-center space-x-1 ml-8"
            role="alert"
          >
            <span>❌</span>
            <span>{error}</span>
          </p>
        )}
        
        {helper && !error && (
          <p 
            id={`${checkboxId}-helper`}
            className="text-sm text-neutral-500 flex items-center space-x-1 ml-8"
          >
            <span>💡</span>
            <span>{helper}</span>
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

// Radio Group Component
interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps extends BaseInputProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const RadioGroup = ({ 
  label, 
  error, 
  helper, 
  required, 
  name, 
  options, 
  value, 
  onChange,
  className = '' 
}: RadioGroupProps) => {
  const groupId = `radio-group-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <fieldset className={`space-y-4 ${className}`}>
      {label && (
        <legend className="flex items-center text-sm font-medium text-neutral-700">
          <span className="mr-1">🔘</span>
          {label}
          {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
        </legend>
      )}
      
      <div 
        className="space-y-3"
        role="radiogroup"
        aria-labelledby={label ? `${groupId}-label` : undefined}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          error ? `${groupId}-error` : helper ? `${groupId}-helper` : undefined
        }
      >
        {options.map((option) => {
          const radioId = `${name}-${option.value}`;
          
          return (
            <div key={option.value} className="flex items-start space-x-3">
              <input
                type="radio"
                id={radioId}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={(e) => onChange?.(e.target.value)}
                disabled={option.disabled}
                className={`
                  w-5 h-5 mt-0.5 border-2 border-neutral-300
                  text-primary-600 focus:ring-4 focus:ring-primary-100 focus:ring-offset-0
                  transition-colors duration-200
                  ${error ? 'border-red-300' : ''}
                `}
              />
              
              <div className="flex-1">
                <label 
                  htmlFor={radioId}
                  className="text-sm font-medium text-neutral-700 cursor-pointer block"
                >
                  {option.label}
                </label>
                
                {option.description && (
                  <p className="text-sm text-neutral-600 mt-1">
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {error && (
        <p 
          id={`${groupId}-error`}
          className="text-sm text-red-600 flex items-center space-x-1"
          role="alert"
        >
          <span>❌</span>
          <span>{error}</span>
        </p>
      )}
      
      {helper && !error && (
        <p 
          id={`${groupId}-helper`}
          className="text-sm text-neutral-500 flex items-center space-x-1"
        >
          <span>💡</span>
          <span>{helper}</span>
        </p>
      )}
    </fieldset>
  );
};
