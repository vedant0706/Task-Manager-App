import React, { useState, useRef, useEffect } from 'react'
import { LuChevronDown } from 'react-icons/lu';

const SelectDropdown = ({ options, value, onChange, placeholder }) => {

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleSelect = (option) => {
        onChange(option);
        setIsOpen(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find((opt) => opt.value === value);

    return (
        <div className='relative w-full' ref={dropdownRef}>
            {/* Dropdown Button */}
            <button
                type='button'
                onClick={() => setIsOpen(!isOpen)}
                className='w-full text-sm outline-none flex justify-between items-center px-4 py-3 rounded-lg border transition-all duration-200'
                style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    borderColor: 'var(--color-border)',
                    color: value ? 'var(--color-text)' : 'var(--color-text-muted)',
                }}
            >
                <span>{selectedOption?.label || placeholder}</span>
                <span className='ml-2 flex-shrink-0' style={{ color: 'var(--color-text-muted)' }}>
                    <LuChevronDown className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </span>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className='absolute w-full mt-1 rounded-lg shadow-lg border z-10 animate-slide-in' style={{
                    backgroundColor: 'var(--color-card)',
                    borderColor: 'var(--color-border)',
                }}>
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type='button'
                            onClick={() => handleSelect(option.value)}
                            className='w-full px-4 py-3 text-sm cursor-pointer transition-colors text-left'
                            style={{
                                color: value === option.value ? 'var(--color-primary)' : 'var(--color-text)',
                                backgroundColor: value === option.value ? 'var(--color-primary-light)' : 'transparent',
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SelectDropdown