import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import moment from 'moment';
import AvatarGroup from '../../components/AvatarGroup';
import { LuSquareArrowOutUpRight, LuPencil } from 'react-icons/lu';

const ViewTaskDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'In Progress':
                return {
                    textColor: 'var(--color-primary)',
                    bgColor: 'var(--color-primary-light)',
                    borderColor: 'rgba(37, 99, 235, 0.2)',
                };
            case 'Completed':
                return {
                    textColor: 'var(--color-success)',
                    bgColor: 'rgba(16, 185, 129, 0.1)',
                    borderColor: 'rgba(16, 185, 129, 0.2)',
                };
            default:
                return {
                    textColor: 'var(--color-warning)',
                    bgColor: 'rgba(245, 158, 11, 0.1)',
                    borderColor: 'rgba(245, 158, 11, 0.2)',
                };
        }
    };

    // get Task info by ID
    const getTaskDetailsById = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.TASKS.GET_TASK_BY_ID(id));

            if (response.data) {
                const taskInfo = response.data;
                setTask(taskInfo);
            }
        } catch (error) {
            console.error('Error fetcing users:', error);
        }
    };

    // handle todo check
    const updateTodoChecklist = async (index) => {
        const todoCheckList = [...(task?.todoCheckList || [])];
        const taskId = id;

        if (todoCheckList && todoCheckList[index]) {
            todoCheckList[index].completed = !todoCheckList[index].completed;

            try {
                const response = await axiosInstance.put(
                    API_PATHS.TASKS.UPDATE_TODO_CHECKLIST(taskId),
                    { todoCheckList }
                );

                if (response.status === 200) {
                    setTask(response.data?.task || task);
                } else {
                    todoCheckList[index].completed = !todoCheckList[index].completed;
                }
            } catch (error) {
                todoCheckList[index].completed = !todoCheckList[index].completed;
            }
        }
    };
    // Handle attachement link click
    const handleLinkClick = (link) => {
        if (!/^https?:\/\//i.test(link)) {
            link = 'https://' + link;       // Defaul to HTTPS
        }
        window.open(link, '_blank');
    };

    useEffect(() => {
        if (id) {
            getTaskDetailsById();
        }
        return () => { };
    }, [id]);

    if (!task) {
        return (
            <DashboardLayout activeMenu='My Tasks'>
                <div className='card-elevated flex items-center justify-center min-h-[400px]'>
                    <div className='spinner' style={{ width: '40px', height: '40px', borderWidth: '3px' }} />
                </div>
            </DashboardLayout>
        )
    }

    const statusStyles = getStatusStyles(task?.status);

    return (
        <DashboardLayout activeMenu='My Tasks'>
            <div className='mt-5 animate-fade-in'>
                {task && (
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-4'>
                        <div className='card-elevated col-span-1 md:col-span-3'>
                            <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6'>
                                <h2 className='text-xl md:text-2xl font-semibold' style={{ color: 'var(--color-text)' }}>
                                    {task?.title}
                                </h2>

                                <div className='flex items-center gap-2 flex-shrink-0'>
                                    <span className='text-sm font-medium px-4 py-1.5 rounded-full' style={{
                                        color: statusStyles.textColor,
                                        backgroundColor: statusStyles.bgColor,
                                        border: '1px solid',
                                        borderColor: statusStyles.borderColor,
                                    }}>
                                        {task?.status}
                                    </span>
                                    <button
                                        type='button'
                                        className='card-btn'
                                        onClick={() => navigate('/user/edit-task', { state: { taskId: task._id } })}
                                    >
                                        <LuPencil className='w-4 h-4' /> Edit
                                    </button>
                                </div>
                            </div>

                            <div className='space-y-6'>
                                <InfoBox label='Description' value={task?.description} />

                                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                                    <InfoBox label='Priority' value={task?.priority} />
                                    <InfoBox label='Due Date' value={task?.dueDate ? moment(task?.dueDate).format('Do MMM YYYY') : 'N/A'} />
                                    <InfoBox label='Created On' value={task?.createdAt ? moment(task?.createdAt).format('Do MMM YYYY') : 'N/A'} />
                                </div>

                                <div>
                                    <label className="text-sm font-medium mb-2 block" style={{ color: 'var(--color-text-secondary)' }}>
                                        Assigned To
                                    </label>
                                    <AvatarGroup avatars={task?.assignedTo?.map((item) => item?.profileImageUrl) || []} maxVisible={5} />
                                </div>

                                <div>
                                    <label className="text-sm font-medium mb-3 block" style={{ color: 'var(--color-text-secondary)' }}>
                                        Todo Checklist
                                    </label>

                                    {task?.todoCheckList?.map((item, index) => (
                                        <TodoCheckList
                                            key={`todo_${index}`}
                                            text={item.text}
                                            isChecked={item?.completed}
                                            onChange={() => updateTodoChecklist(index)}
                                        />
                                    ))}
                                </div>

                                {task?.attachments?.length > 0 && (
                                    <div>
                                        <label className="text-sm font-medium mb-3 block" style={{ color: 'var(--color-text-secondary)' }}>
                                            Attachments
                                        </label>

                                        {task?.attachments?.map((link, index) => (
                                            <Attachment
                                                key={`link_${index}`}
                                                link={link}
                                                index={index}
                                                onClick={() => handleLinkClick(link)}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default ViewTaskDetails

const InfoBox = ({ label, value }) => {
    return (
        <>
            <label className="text-sm font-medium mb-1 block" style={{ color: 'var(--color-text-secondary)' }}>
                {label}
            </label>

            <p className='text-sm font-medium' style={{ color: 'var(--color-text)' }}>
                {value}
            </p>
        </>
    )
}

const TodoCheckList = ({ text, isChecked, onChange }) => {
    return (
        <div className='flex items-center gap-3 p-3 rounded-lg transition-colors cursor-pointer'
            onClick={onChange}
            style={{
                backgroundColor: isChecked ? 'var(--color-success)/10' : 'var(--color-bg-secondary)',
                borderColor: isChecked ? 'var(--color-success)' : 'var(--color-border)',
                borderWidth: '1px',
                borderStyle: 'solid',
            }}
        >
            <input type="checkbox"
                checked={isChecked}
                onChange={(e) => e.stopPropagation()}
                className='w-5 h-5 rounded border-2 cursor-pointer accent-primary'
                style={{ borderColor: 'var(--color-border)' }}
            />
            <p className='text-sm' style={{
                color: isChecked ? 'var(--color-success)' : 'var(--color-text)',
                textDecoration: isChecked ? 'line-through' : 'none',
            }}>
                {text}
            </p>
        </div>
    )
}

const Attachment = ({ link, index, onClick }) => {
    return (
        <div className='flex justify-between px-4 py-3 rounded-lg mb-2 mt-2 cursor-pointer transition-colors'
            onClick={onClick}
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderColor: 'var(--color-border)',
                borderWidth: '1px',
                borderStyle: 'solid',
            }}
        >
            <div className='flex-1 flex items-center gap-3 min-w-0'>
                <span className='text-xs font-medium flex-shrink-0' style={{ color: 'var(--color-text-muted)' }}>
                    {index < 9 ? `0${index + 1}` : index + 1}
                </span>

                <p className='text-sm truncate' style={{ color: 'var(--color-text)' }}>{link}</p>
            </div>

            <LuSquareArrowOutUpRight className='flex-shrink-0' style={{ color: 'var(--color-text-muted)' }} />
        </div>
    )
}