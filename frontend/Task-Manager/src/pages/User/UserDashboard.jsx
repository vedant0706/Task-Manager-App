import React, { useContext, useEffect, useState } from 'react'
import { uesUserAuth } from '../../hooks/useUserAuth'
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import moment from 'moment';
import InfoCard from '../../components/Cards/InfoCard';
import { addThousandsSeparator, getGreeting } from '../../utils/helper';
import { LuArrowRight } from 'react-icons/lu';
import TaskListTable from '../../components/TaskListTable';
import CustomPieChart from '../../components/Charts/CustomPieChart';
import CustomBarChart from '../../components/Charts/CustomBarChart';

const CHART_COLORS = ["#2563EB", "#06B6D4", "#10B981"];

const UserDashboard = () => {
    uesUserAuth();

    const { user } = useContext(UserContext);

    const navigate = useNavigate();

    const [dashboardData, setDashboardData] = useState(null);
    const [pieChartData, setPieChartChartData] = useState([]);
    const [barChartData, setBardChartData] = useState([]);


    // Prepare Chart Data
    const prepareChartData = (data) => {
        const taskDistribution = data?.taskDistribution || null;
        const taskPriorityLevels = data?.taskPriorityLevels || null

        const taskDistributionData = [
            { status: 'Pending', count: taskDistribution?.Pending || 0 },
            { status: 'In Progress', count: taskDistribution?.InProgress || 0 },
            { status: 'Completed', count: taskDistribution?.Completed || 0 },
        ];

        setPieChartChartData(taskDistributionData);

        const PriorityLevelData = [
            { priority: 'Low', count: taskPriorityLevels?.Low || 0 },
            { priority: 'Medium', count: taskPriorityLevels?.Medium || 0 },
            { priority: 'High', count: taskPriorityLevels?.High || 0 },
        ];

        setBardChartData(PriorityLevelData);
    }

    const getDashboardData = async () => {
        try {
            const response = await axiosInstance.get(
                API_PATHS.TASKS.GET_USER_DASHBOARD_DATA
            );
            if (response.data) {
                setDashboardData(response.data);
                prepareChartData(response.data?.charts || null);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }

    const onSeeMore = () => {
        navigate('/user/tasks')
    }

    useEffect(() => {
        getDashboardData();

        return () => { }
    }, []);

    return (
        <DashboardLayout activeMenu="Dashboard">
            <div className='animate-fade-in'>
                <div className='mb-6 md:mb-8'>
                    <h2 className='section-title'>{getGreeting()}, {user?.name}!</h2>
                    <p className='section-subtitle mt-1'>{moment().format('dddd, MMMM Do, YYYY')}</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8'>
                    <InfoCard
                        label='Total Tasks'
                        value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.All || 0)}
                        iconColor='primary'
                    />

                    <InfoCard
                        label='Pending Tasks'
                        value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.Pending || 0)}
                        iconColor='warning'
                    />

                    <InfoCard
                        label='In Progress'
                        value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.InProgress || 0)}
                        iconColor='primary'
                    />

                    <InfoCard
                        label='Completed'
                        value={addThousandsSeparator(dashboardData?.charts?.taskDistribution?.Completed || 0)}
                        iconColor='success'
                    />
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 md:mb-8'>

                    <div className='card-elevated'>
                        <div className='flex items-center justify-between mb-6'>
                            <h5 className='font-semibold text-lg' style={{ color: 'var(--color-text)' }}>Task Distribution</h5>
                        </div>

                        <CustomPieChart
                            data={pieChartData}
                            colors={CHART_COLORS} />
                    </div>

                    <div className='card-elevated'>
                        <div className='flex items-center justify-between mb-6'>
                            <h5 className='font-semibold text-lg' style={{ color: 'var(--color-text)' }}>Task Priority Levels</h5>
                        </div>

                        <CustomBarChart
                            data={barChartData} />
                    </div>

                    <div className='lg:col-span-2 card-elevated'>
                        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6'>
                            <h5 className='font-semibold text-lg' style={{ color: 'var(--color-text)' }}>Recent Tasks</h5>

                            <button className='card-btn' onClick={onSeeMore}>
                                See All
                                <LuArrowRight className='text-base' />
                            </button>
                        </div>

                        <TaskListTable tableData={dashboardData?.recentTasks || []} />
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default UserDashboard