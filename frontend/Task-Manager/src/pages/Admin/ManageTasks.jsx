import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { LuFileSpreadsheet } from 'react-icons/lu';
import TaskStatusTabs from '../../components/TaskStatusTabs';
import TaskCard from '../../components/Cards/TaskCard';
import toast from 'react-hot-toast';

const ManageTasks = () => {

    const [allTasks, setAllTasks] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filterStatus, setFilterStatus] = useState('All');

    const navigate = useNavigate();

    const getAllTasks = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.TASKS.GET_ALL_TASKS, {
                params: {
                    status: filterStatus === 'All' ? "" : filterStatus,
                },
            });

            setAllTasks(response.data?.tasks?.length > 0 ? response.data.tasks : []);

            // Map statusSummary data with fixed label and order
            const statusSummary = response.data?.statusSummary || {};

            const statusArray = [
                { label: 'All', count: statusSummary.all || 0 },
                { label: 'Pending', count: statusSummary.pendingTasks || 0 },
                { label: 'In Progress', count: statusSummary.inProgressTasks || 0 },
                { label: 'Completed', count: statusSummary.completedTasks || 0 },
            ];
            setTabs(statusArray);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleClick = (taskData) => {
        navigate(`/admin/create-task`, { state: { taskId: taskData._id } })
    };

    // download task report
    const handleDownloadReport = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.REPORTS.EXPORT_TASKS, {
                responseType: 'blob',
            });

            // Create a URL for the blob
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'task_details.xlsx');
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading task details:', error);
            toast.error('Failed to download task details. Please try again.');
        }
    };

    useEffect(() => {
        getAllTasks(filterStatus);
        return () => { }
    }, [filterStatus]);


    return (
        <DashboardLayout activeMenu='Manage Tasks'>
            <div className='my-5 animate-fade-in'>
                <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6'>
                    <div className='flex items-center justify-between gap-3'>
                        <h2 className='text-xl md:text-2xl font-semibold' style={{ color: 'var(--color-text)' }}>
                            My Tasks
                        </h2>
                    </div>

                    <div className='flex items-center gap-3'>
                        {tabs?.[0]?.count > 0 && (
                            <>
                                <TaskStatusTabs
                                    tabs={tabs}
                                    activeTab={filterStatus}
                                    setActiveTab={setFilterStatus}
                                />

                                <button className='download-btn hidden sm:flex' onClick={handleDownloadReport}>
                                    <LuFileSpreadsheet className='text-lg' />
                                    Download Report
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {allTasks.length === 0 ? (
                    <div className='card-elevated flex flex-col items-center justify-center py-16 text-center'>
                        <div className='w-16 h-16 rounded-full flex items-center justify-center mb-4'
                            style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                            <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' />
                            </svg>
                        </div>
                        <h3 className='text-lg font-semibold mb-2' style={{ color: 'var(--color-text)' }}>
                            No tasks found
                        </h3>
                        <p className='text-sm' style={{ color: 'var(--color-text-secondary)' }}>
                            {filterStatus === 'All' ? 'Create your first task to get started!' : `No ${filterStatus.toLowerCase()} tasks at the moment.`}
                        </p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6'>
                        {allTasks?.map((item, index) => (
                            <TaskCard
                                key={item._id}
                                title={item.title}
                                description={item.description}
                                priority={item.priority}
                                status={item.status}
                                progress={item.progress}
                                createdAt={item.createdAt}
                                dueDate={item.dueDate}
                                assignedTo={item.assignedTo?.map((item) => item.profileImageUrl)}
                                attachmentCount={item.attachement?.length || 0}
                                completedTodoCount={item.completedTodoCount || 0}
                                todoChecklist={item.todoChecklist || []}
                                onClick={() => {
                                    handleClick(item);
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default ManageTasks