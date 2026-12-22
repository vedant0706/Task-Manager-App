import React from 'react'
import { getImageUrl } from '../../utils/helper'

const UserCard = ({ userInfo }) => {

    const getStatStyles = (status) => {
        switch (status) {
            case 'In Progress':
                return {
                    textColor: 'var(--color-primary)',
                    bgColor: 'var(--color-primary-light)',
                };
            case 'Completed':
                return {
                    textColor: 'var(--color-success)',
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                };
            default:
                return {
                    textColor: 'var(--color-warning)',
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                };
        }
    };

    return (
        <div className='user-card p-4 transition-all duration-300 hover:shadow-lg'>
            <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-4'>
                    <img
                        src={getImageUrl(userInfo?.profileImageUrl)}
                        alt={`Avatar`}
                        className='w-12 h-12 rounded-full border-2 object-cover'
                        style={{ borderColor: 'var(--color-border)' }}
                    />

                    <div className='min-w-0'>
                        <p className='text-sm font-semibold truncate' style={{ color: 'var(--color-text)' }}>
                            {userInfo?.name}
                        </p>
                        <p className='text-xs truncate' style={{ color: 'var(--color-text-secondary)' }}>
                            {userInfo?.email}
                        </p>
                    </div>
                </div>
            </div>
            <div className='flex items-end gap-3'>
                <StatCard
                    label='Pending'
                    count={userInfo?.pendingTasks || 0}
                    status='Pending'
                />

                <StatCard
                    label='In Progress'
                    count={userInfo?.inProgressTasks || 0}
                    status='In Progress'
                />

                <StatCard
                    label='Completed'
                    count={userInfo?.completedTasks || 0}
                    status='Completed'
                />
            </div>
        </div>
    )
}

export default UserCard


const StatCard = ({ label, count, status }) => {

    const styles = getStatStyles(status);

    return (
        <div className='flex-1 text-xs font-medium px-3 py-2 rounded-lg text-center' style={{
            color: styles.textColor,
            backgroundColor: styles.bgColor,
        }}>
            <span className='font-semibold text-base block'>{count}</span>
            {label}
        </div>
    )
}

function getStatStyles(status) {
    switch (status) {
        case 'In Progress':
            return {
                textColor: 'var(--color-primary)',
                bgColor: 'var(--color-primary-light)',
            };
        case 'Completed':
            return {
                textColor: 'var(--color-success)',
                bgColor: 'rgba(16, 185, 129, 0.1)',
            };
        default:
            return {
                textColor: 'var(--color-warning)',
                bgColor: 'rgba(245, 158, 11, 0.1)',
            };
    }
}