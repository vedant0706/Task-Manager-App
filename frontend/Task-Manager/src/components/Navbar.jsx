import React, { useState, useContext } from 'react'
import SideMenu from './SideMenu'
import { HiOutlineMenu, HiOutlineX, HiOutlineSun, HiOutlineMoon } from 'react-icons/hi';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);
    const { darkMode, toggleDarkMode } = useContext(ThemeContext);

    return (
        <div className='flex items-center justify-between gap-5 py-4 px-6 sticky top-0 z-30 transition-all duration-300 backdrop-blur-sm border-b'
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderColor: 'var(--color-border)',
            }}
        >
            <div className='flex items-center justify-between w-full'>
                <div className='flex items-center gap-4'>
                    <button className='block lg:hidden p-2 rounded-lg transition-colors' onClick={() => setOpenSideMenu(!openSideMenu)}>
                        {openSideMenu ? (
                            <HiOutlineX className='text-2xl' style={{ color: 'var(--color-text)' }} />
                        ) : (
                            <HiOutlineMenu className='text-2xl' style={{ color: 'var(--color-text)' }} />
                        )}
                    </button>

                    <h2 className='text-lg md:text-xl font-semibold' style={{
                        color: 'var(--color-text)',
                        fontFamily: 'var(--font-display)'
                    }}>
                        Task Manager
                    </h2>
                </div>

                <div className='flex items-center gap-3'>
                    <button
                        className='p-2 rounded-lg transition-all duration-200 focus-visible-ring'
                        onClick={toggleDarkMode}
                        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        style={{
                            backgroundColor: 'var(--color-bg-tertiary)',
                            color: 'var(--color-text)'
                        }}
                    >
                        {darkMode ? (
                            <HiOutlineSun className='text-xl' />
                        ) : (
                            <HiOutlineMoon className='text-xl' />
                        )}
                    </button>
                </div>
            </div>

            {openSideMenu && (
                <div className='fixed top-0 left-0 z-40 w-full h-full lg:hidden'>
                    <div
                        className='absolute inset-0 bg-black/50'
                        onClick={() => setOpenSideMenu(false)}
                        aria-hidden="true"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                    />
                    <div className='absolute top-0 left-0 h-full w-64'>
                        <SideMenu activeMenu={activeMenu} />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Navbar