import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa6';

const Input = ({ value, onChange, label, placeholder, type, leftIcon, error, ...props }) => {

    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const isPassword = type === 'password';

    return (
        <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                {label}
            </label>

            <div className='input-box relative' style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderColor: error ? 'var(--color-error)' : 'var(--color-border)'
            }}>
                {leftIcon && (
                    <div className='absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none'
                        style={{ color: 'var(--color-text-muted)' }}>
                        {leftIcon}
                    </div>
                )}

                <input
                    type={isPassword ? (showPassword ? 'text' : 'password') : type}
                    placeholder={placeholder}
                    className={`w-full bg-transparent outline-none ${leftIcon ? 'pl-12' : ''} ${isPassword ? 'pr-12' : ''}`}
                    value={value}
                    onChange={(e) => onChange(e)}
                    {...props}
                    style={{ color: 'var(--color-text)' }}
                />

                {isPassword && (
                    <button
                        type='button'
                        className='absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded transition-colors'
                        onClick={toggleShowPassword}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            <FaRegEye size={20} style={{ color: 'var(--color-primary)' }} />
                        ) : (
                            <FaRegEyeSlash size={20} style={{ color: 'var(--color-text-muted)' }} />
                        )}
                    </button>
                )}
            </div>
        </div>
    )
}

export default Input