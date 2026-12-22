import React, { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { LuFileSpreadsheet } from 'react-icons/lu';
import UserCard from '../../components/Cards/UserCard';
import toast from 'react-hot-toast';

const ManageUsers = () => {

    const [allUsers, setAllUsers] = useState([]);

    const getAllUsers = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.USERS.GET_ALL_USERS);
            if (response.data?.length > 0) {
                setAllUsers(response.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    // download task report
    const handleDownloadReport = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.REPORTS.EXPORT_USERS, {
                responseType: 'blob',
            });

            // Create a URL for that blob
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'user_details.xlsx');
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading expense details:', error);
            toast.error('Failed to download expense details. Please try again.');
        }
    }

    useEffect(() => {
        getAllUsers();

        return () => { }
    }, []);

    return (
        <DashboardLayout activeMenu='Team Members'>
            <div className='mt-5 mb-10 animate-fade-in'>
                <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6'>
                    <h2 className='text-xl md:text-2xl font-semibold' style={{ color: 'var(--color-text)' }}>
                        Team Members
                    </h2>

                    <button className='download-btn' onClick={handleDownloadReport}>
                        <LuFileSpreadsheet className='text-lg' />
                        Download Report
                    </button>
                </div>

                {allUsers.length === 0 ? (
                    <div className='card-elevated flex flex-col items-center justify-center py-16 text-center'>
                        <div className='w-16 h-16 rounded-full flex items-center justify-center mb-4'
                            style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                            <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' />
                            </svg>
                        </div>
                        <h3 className='text-lg font-semibold mb-2' style={{ color: 'var(--color-text)' }}>
                            No team members found
                        </h3>
                        <p className='text-sm' style={{ color: 'var(--color-text-secondary)' }}>
                            Users will appear here once they register.
                        </p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
                        {allUsers?.map((user) => (
                            <UserCard key={user._id} userInfo={user} />
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default ManageUsers