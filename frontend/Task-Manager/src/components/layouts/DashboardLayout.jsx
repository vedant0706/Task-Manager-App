import React, { useContext } from 'react'
import { UserContext } from '../../context/UserContext'
import Navbar from '../Navbar';
import SideMenu from '../SideMenu';

const DashboardLayout = ({ children, activeMenu }) => {

    const { user } = useContext(UserContext);

    return (
        <div className='min-h-screen' style={{ backgroundColor: 'var(--color-bg)' }}>
            <Navbar activeMenu={activeMenu} />

            {user && (
                <div className='flex'>
                    <div className='hidden lg:block w-64'>
                        <SideMenu activeMenu={activeMenu} />
                    </div>

                    <main className='flex-1 lg:ml-0 p-4 md:p-6 lg:p-8'>
                        {children}
                    </main>
                </div>
            )}
        </div>
    )
}

export default DashboardLayout