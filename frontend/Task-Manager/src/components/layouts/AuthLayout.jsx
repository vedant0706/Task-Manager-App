import React, { useContext } from 'react';
import UI_IMG from '../../assets/image/auth-img.png';
import { ThemeContext } from '../../context/ThemeContext';

const AuthLayout = ({ children }) => {
    const { darkMode } = useContext(ThemeContext);

    const containerStyle = darkMode
        ? 'min-h-screen flex'
        : 'min-h-screen flex';

    const leftPanelStyle = {
        backgroundColor: 'var(--color-bg)',
        padding: '2rem',
    };

    const rightPanelStyle = {
        background: darkMode
            ? 'linear-gradient(135deg, #050505 0%, #0B192C 100%)'
            : 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 55%, #ECFEFF 100%)',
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

            <div className='hidden lg:flex lg:w-[45%] xl:w-[55%] items-center justify-center p-10 relative overflow-hidden'
                style={rightPanelStyle}>
                <div
                    className='absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none'
                    style={{ backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.12)' : 'rgba(37, 99, 235, 0.14)' }}
                />
                <div
                    className='absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none'
                    style={{ backgroundColor: darkMode ? 'rgba(34, 211, 238, 0.08)' : 'rgba(6, 182, 212, 0.14)' }}
                />
                <img
                    src={UI_IMG}
                    alt="Task Manager Illustration"
                    className="relative w-full max-w-lg h-auto rounded-2xl shadow-2xl border"
                    style={{ borderColor: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.8)' }}
                />
            </div>
        </div>
    )
}

export default AuthLayout