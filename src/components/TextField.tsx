import type { ChangeEvent, FocusEvent } from 'react';
import { Icon } from './Icon';

interface TextFieldProps {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  type?: 'text' | 'email';
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  autoComplete?: string;
  required?: boolean;
}

/** Champ de formulaire accessible : label, état d'erreur, aria-invalid et aria-describedby. */
export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  multiline = false,
  rows = 6,
  maxLength,
  autoComplete,
  required = false,
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    value,
    maxLength,
    autoComplete,
    required,
    className: 'field-control',
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': error ? errorId : undefined,
    onBlur: (_event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onBlur(),
  };

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fog-100">
        {label}
        {required && (
          <span className="text-accent" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {multiline ? (
        <textarea
          {...shared}
          rows={rows}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        />
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-2 text-sm text-red-300">
          <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
