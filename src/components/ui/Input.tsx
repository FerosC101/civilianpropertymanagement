// components/ui/Input.tsx
import React from 'react';

interface InputProps {
    label?: string;
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    className?: string;
    id?: string;
    name?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({
                                                label,
                                                type = 'text',
                                                value,
                                                onChange,
                                                placeholder,
                                                disabled = false,
                                                required = false,
                                                className = '',
                                                id,
                                                name,
                                                error
                                            }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    const inputClasses = [
        'input',
        error ? 'input-error' : '',
        disabled ? 'input-disabled' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="input-wrapper">
            {label && (
                <label htmlFor={id} className="input-label">
        {label}
    {required && <span className="required">*</span>}
        </label>
    )}
    <input
        type={type}
    id={id}
    name={name}
    value={value}
    onChange={handleChange}
    placeholder={placeholder}
    disabled={disabled}
    required={required}
    className={inputClasses}
    />
    {error && (
        <span className="input-error-message">{error}</span>
    )}
    </div>
);
};