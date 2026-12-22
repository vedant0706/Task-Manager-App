import React from 'react'
import moment from 'moment';

const TaskListTable = ({ tableData }) => {

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Completed':
                return {
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    textColor: 'var(--color-success)',
                    borderColor: 'rgba(16, 185, 129, 0.2)',
                };
            case 'Pending':
                return {
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    textColor: 'var(--color-warning)',
                    borderColor: 'rgba(245, 158, 11, 0.2)',
                };
            case 'In Progress':
                return {
                    bgColor: 'var(--color-primary-light)',
                    textColor: 'var(--color-primary)',
                    borderColor: 'rgba(37, 99, 235, 0.2)',
                };
            default:
                return {
                    bgColor: 'var(--color-bg-tertiary)',
                    textColor: 'var(--color-text-muted)',
                    borderColor: 'var(--color-border)',
                };
        }
    }

    const getPriorityStyles = (priority) => {
        switch (priority) {
            case 'High':
                return {
                    bgColor: 'rgba(239, 68, 68, 0.1)',
                    textColor: 'var(--color-error)',
                    borderColor: 'rgba(239, 68, 68, 0.2)',
                };
            case 'Medium':
                return {
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    textColor: 'var(--color-warning)',
                    borderColor: 'rgba(245, 158, 11, 0.2)',
                };
            case 'Low':
                return {
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    textColor: 'var(--color-success)',
                    borderColor: 'rgba(16, 185, 129, 0.2)',
                };
            default:
                return {
                    bgColor: 'var(--color-bg-tertiary)',
                    textColor: 'var(--color-text-muted)',
                    borderColor: 'var(--color-border)',
                };
        }
    };

    return (
        <div className='overflow-x-auto rounded-xl'>
            <table className='min-w-full' style={{ borderCollapse: 'separate', borderSpacing: '0 8px' }}>
                <thead>
                    <tr>
                        <th className='pb-3 pl-4 pr-2 text-left font-medium text-sm' style={{ color: 'var(--color-text-muted)' }}>Name</th>
                        <th className='pb-3 px-2 text-left font-medium text-sm' style={{ color: 'var(--color-text-muted)' }}>Status</th>
                        <th className='pb-3 px-2 text-left font-medium text-sm' style={{ color: 'var(--color-text-muted)' }}>Priority</th>
                        <th className='pb-3 px-4 text-left font-medium text-sm hidden md:table-cell' style={{ color: 'var(--color-text-muted)' }}>Created On</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((task) => (
                        <tr key={task._id} style={{ backgroundColor: 'var(--color-card)' }}>
                            <td className='px-4 py-4 text-sm line-clamp-1 overflow-hidden' style={{ color: 'var(--color-text)' }}>{task.title}</td>
                            <td className='px-2 py-4'>
                                <span className='px-3 py-1 text-xs rounded-full inline-block font-medium' style={{
                                    backgroundColor: getStatusStyles(task.status).bgColor,
                                    color: getStatusStyles(task.status).textColor,
                                    border: '1px solid',
                                    borderColor: getStatusStyles(task.status).borderColor,
                                }}>{task.status}</span>
                            </td>
                            <td className='px-2 py-4'>
                                <span className='px-3 py-1 text-xs rounded-full inline-block font-medium' style={{
                                    backgroundColor: getPriorityStyles(task.priority).bgColor,
                                    color: getPriorityStyles(task.priority).textColor,
                                    border: '1px solid',
                                    borderColor: getPriorityStyles(task.priority).borderColor,
                                }}>{task.priority}</span>
                            </td>
                            <td className='px-4 py-4 text-sm text-nowrap hidden md:table-cell' style={{ color: 'var(--color-text-secondary)' }}>{task.createdAt ? moment(task.createdAt).format('Do MMM YYYY') : 'N/A'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TaskListTable