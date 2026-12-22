import React from 'react'
import moment from 'moment';
import Progress from '../Progress';
import AvatarGroup from '../AvatarGroup';
import { LuPaperclip } from 'react-icons/lu';

const TaskCard = ({ title, description, priority, status, progress, createdAt, dueDate, assignedTo, attachmentCount, completedTodoCount, todoChecklist, onClick }) => {

    const getStatusStyles = () => {
        switch (status) {
            case 'In Progress':
                return {
                    textColor: 'var(--color-primary)',
                    bgColor: 'var(--color-primary-light)',
                    borderColor: 'rgba(37, 99, 235, 0.2)',
                    borderLeft: 'var(--color-primary)',
                };
            case 'Completed':
                return {
                    textColor: 'var(--color-success)',
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    borderColor: 'rgba(16, 185, 129, 0.2)',
                    borderLeft: 'var(--color-success)',
                };
            default:
                return {
                    textColor: 'var(--color-warning)',
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    borderColor: 'rgba(245, 158, 11, 0.2)',
                    borderLeft: 'var(--color-warning)',
                };
        }
    };

    const getPriorityStyles = () => {
        switch (priority) {
            case 'Low':
                return {
                    textColor: 'var(--color-success)',
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    borderColor: 'rgba(16, 185, 129, 0.2)',
                };
            case 'Medium':
                return {
                    textColor: 'var(--color-warning)',
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    borderColor: 'rgba(245, 158, 11, 0.2)',
                };
            default:
                return {
                    textColor: 'var(--color-error)',
                    bgColor: 'rgba(239, 68, 68, 0.1)',
                    borderColor: 'rgba(239, 68, 68, 0.2)',
                };
        }
    };

    const statusStyles = getStatusStyles();
    const priorityStyles = getPriorityStyles();

    return (
        <div
            className='rounded-xl py-4 cursor-pointer transition-all duration-300'
            onClick={onClick}
            style={{
                backgroundColor: 'var(--color-card)',
                borderColor: 'var(--color-border)',
                boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.05)';
                e.currentTarget.style.backgroundColor = 'var(--color-card-hover)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)';
                e.currentTarget.style.backgroundColor = 'var(--color-card)';
            }}
        >
            <div className='flex items-center gap-3 px-4'>
                <span className='text-xs font-medium px-3 py-1 rounded-full' style={{
                    color: statusStyles.textColor,
                    backgroundColor: statusStyles.bgColor,
                    border: '1px solid',
                    borderColor: statusStyles.borderColor,
                }}>
                    {status}
                </span>
                <span className='text-xs font-medium px-3 py-1 rounded-full' style={{
                    color: priorityStyles.textColor,
                    backgroundColor: priorityStyles.bgColor,
                    border: '1px solid',
                    borderColor: priorityStyles.borderColor,
                }}>
                    {priority} Priority
                </span>
            </div>

            <div className='px-4' style={{ borderLeft: `3px solid ${statusStyles.borderLeft}` }}>
                <p className='text-sm font-medium mt-4 line-clamp-2' style={{ color: 'var(--color-text)' }}>
                    {title}
                </p>

                <p className='text-xs mt-1.5 line-clamp-2 leading-[18px]' style={{ color: 'var(--color-text-secondary)' }}>
                    {description}
                </p>

                <p className='text-sm font-medium mt-2 mb-2 leading-[18px]' style={{ color: 'var(--color-text-secondary)' }}>
                    Task Done:{" "}
                    <span className='font-semibold' style={{ color: 'var(--color-text)' }}>
                        {completedTodoCount} / {todoChecklist.length || 0}
                    </span>
                </p>

                <Progress progress={progress} status={status} />
            </div>

            <div className='px-4'>
                <div className='flex items-center justify-between my-1'>
                    <div>
                        <label className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Start Date</label>
                        <p className='text-sm font-medium' style={{ color: 'var(--color-text)' }}>{moment(createdAt).format('Do MMM YYYY')}</p>
                    </div>

                    <div>
                        <label className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Due Date</label>
                        <p className='text-sm font-medium' style={{ color: 'var(--color-text)' }}>{moment(dueDate).format('Do MMM YYYY')}</p>
                    </div>
                </div>

                <div className='flex items-center justify-between mt-3'>
                    <AvatarGroup avatars={assignedTo || []} />

                    {attachmentCount > 0 && (
                        <div className='flex items-center gap-2 px-2.5 py-1.5 rounded-lg' style={{
                            backgroundColor: 'var(--color-primary-light)',
                        }}>
                            <LuPaperclip style={{ color: 'var(--color-primary)' }} />{" "}
                            <span className='text-xs' style={{ color: 'var(--color-text)' }}>{attachmentCount}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default TaskCard