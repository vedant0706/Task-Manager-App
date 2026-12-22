import React, { useContext } from 'react';
import UI_IMG from '../../assets/image/auth-img.png';
import { ThemeContext } from '../../context/ThemeContext';

const AuthLayout = ({ children }) => {
    const { darkMode } = useContext(ThemeContext);

    const containerStyle = darkMode
        ? 'min-h-screen flex'
        : 'min-h-screen flex';

    const leftPanelStyle = {
        backgroundColor: darkMode ? 'var(--color-bg)' : 'var(--color-bg)',
        padding: '2rem',
    };

    const rightPanelStyle = {
        backgroundColor: darkMode ? 'var(--color-bg-secondary)' : '#F0F4F8',
    };

    return (
        <div className={containerStyle} style={{ backgroundColor: 'var(--color-bg)' }}>
            <div className='w-full md:w-[55%] lg:w-[50%] xl:w-[45%] px-8 py-12 md:px-12 md:py-16 flex flex-col justify-center'
                style={leftPanelStyle}>
                <div className='max-w-md mx-auto w-full'>
                    <div className='flex items-center gap-2 mb-8'>
                        <div className='w-10 h-10 rounded-xl flex items-center justify-center'
                            style={{ backgroundColor: 'var(--color-primary)' }}>
                            <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' />
                            </svg>
                        </div>
                        <span className='text-xl font-bold' style={{
                            color: 'var(--color-text)',
                            fontFamily: 'var(--font-display)'
                        }}>Task Manager</span>
                    </div>
                    {children}
                </div>
            </div>

            <div className='hidden lg:flex lg:w-[45%] xl:w-[55%] items-center justify-center p-8 relative overflow-hidden'
                style={rightPanelStyle}>
                <div className='absolute inset-0' style={{
                    background: darkMode
                        ? 'linear-gradient(135deg, var(--color-primary)/5 0%, var(--color-accent)/5 100%)'
                        : 'linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent)/20 100%)'
                }} />
                <div className='absolute inset-0 bg-[url("/bg-pattern.svg")] bg-cover opacity-5' />
                <img src={UI_IMG} alt="Task Manager Illustration" className="relative w-full max-w-lg h-auto" />
            </div>
        </div>
    )
}

export default AuthLayout