import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom';
import { SIDE_MENU_DATA, SIDE_MENU_USER_DATA } from '../utils/data';
import { ThemeContext } from '../context/ThemeContext';
import { getImageUrl } from '../utils/helper';

const SideMenu = ({ activeMenu }) => {

    const { user, clearUser } = useContext(UserContext);
    const { darkMode } = useContext(ThemeContext);
    const [sideMenuData, setSideMenuData] = useState([]);

    const navigate = useNavigate();

    const handleClick = (route) => {
        if (route === 'logout') {
            handleLogout();
            return;
        }

        navigate(route);
    };

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate('/login');
    };

    useEffect(() => {
        if (user) {
            setSideMenuData(user?.role === 'admin' ? SIDE_MENU_DATA : SIDE_MENU_USER_DATA)
        }

        return () => { }
    }, [user]);

    const activeStyles = darkMode
        ? 'text-primary bg-primary/10 border-r-3 border-primary'
        : 'text-primary bg-primary/5 border-r-3 border-primary';

    const inactiveStyles = darkMode
        ? 'text-text-secondary hover:text-text hover:bg-bg-tertiary'
        : 'text-text-secondary hover:text-text hover:bg-bg-tertiary';

    return (
        <div className='w-64 h-[calc(100vh-70px)] sticky top-[70px] z-20 transition-all duration-300'
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderRightColor: 'var(--color-border)'
            }}
        >
            <div className='flex flex-col items-center justify-center mb-7 pt-5 px-4'>
                <div className='relative'>
                    <img
                        src={getImageUrl(user?.profileImageUrl)}
                        alt="Profile Image"
                        className='w-20 h-20 rounded-full border-4'
                        style={{
                            backgroundColor: 'var(--color-bg-tertiary)',
                            borderColor: 'var(--color-border)'
                        }}
                    />
                    {user?.role === 'admin' && (
                        <div className='absolute bottom-0 right-0 text-[10px] font-medium text-white px-2 py-0.5 rounded-full'
                            style={{ backgroundColor: 'var(--color-primary)' }}
                        >
                            Admin
                        </div>
                    )}
                </div>

                <h5 className='mt-3 font-medium leading-6 text-center' style={{ color: 'var(--color-text)' }}>
                    {user?.name || ""}
                </h5>

                <p className='text-[12px] text-center' style={{ color: 'var(--color-text-muted)' }}>{user?.email || ""}</p>
            </div>

            {sideMenuData.map((item, index) => (
                <button
                    key={`menu_${index}`}
                    className={`w-full flex items-center gap-4 text-sm px-4 py-3 mb-2 rounded-r-xl cursor-pointer transition-all duration-200 ${activeMenu == item.label ? activeStyles : inactiveStyles}`}
                    onClick={() => handleClick(item.path)}
                    style={{
                        borderRadius: '0 12px 12px 0'
                    }}
                >
                    <item.icon className='text-xl' style={{ color: 'inherit' }} />
                    <span>{item.label}</span>
                </button>
            ))}
        </div>
    )
}

export default SideMenu