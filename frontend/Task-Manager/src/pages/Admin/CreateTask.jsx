import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { LuTrash2 } from 'react-icons/lu';
import { PRIORITY_DATA } from '../../utils/data';
import SelectDropdown from '../../components/Inputs/SelectDropdown';
import SelectUsers from '../../components/Inputs/SelectUsers';
import TodoListInput from '../../components/Inputs/TodoListInput';
import AddAttachmentsInputs from '../../components/Inputs/AddAttachmentsInputs';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import moment from 'moment';
import Modal from '../../components/Modal';
import DeleteAlert from '../../components/DeleteAlert';
import { UserContext } from '../../context/UserContext';

const CreateTask = () => {

    const { user } = useContext(UserContext);
    const location = useLocation();
    const { taskId } = location.state || {};
    const navigate = useNavigate();

    const [taskData, setTaskData] = useState({
        title: "",
        description: "",
        priority: "Low",
        dueDate: '',
        assignedTo: [],
        todoChecklist: [],
        attachments: [],
    });

    const [currentTask, setCurrentTask] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

    const handleValueChange = (key, value) => {
        setTaskData((prevData) => ({ ...prevData, [key]: value }));
    };

    const clearData = () => {
        // Reset form
        setTaskData({
            title: '',
            description: '',
            priority: '',
            dueDate: '',
            assignedTo: user && user.role !== 'admin' ? [user._id] : [],
            todoChecklist: [],
            attachments: []
        });
    };

    // Create Task
    const createTask = async () => {
        setLoading(true);

        try {
            const todolist = taskData.todoChecklist?.map((item) => ({
                text: item,
                completed: false,
            }));

            const response = await axiosInstance.post(API_PATHS.TASKS.CREATE_TASK, {
                ...taskData,
                dueDate: new Date(taskData.dueDate).toISOString(),
                todoCheckList: todolist,
            });

            toast.success('Task Created Successfully');

            clearData();
        } catch (error) {
            console.error('Error creating task:', error);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    // Update Task
    const updateTask = async () => {

        setLoading(true);

        try {
            const todolist = taskData.todoChecklist?.map((item) => {
                const prevTodoChecklist = currentTask?.todoChecklist || [];
                const matchedTask = prevTodoChecklist.find((task) => task.next == item);

                return {
                    text: item,
                    completed: matchedTask ? matchedTask.completed : false,
                };
            });

            const response = await axiosInstance.put(
                API_PATHS.TASKS.UPDATE_TASK(taskId),
                {
                    ...taskData,
                    dueDate: new Date(taskData.dueDate).toISOString(),
                    todoChecklist: todolist,
                }
            );

            toast.success('Task Updated Successfully');
        } catch (error) {
            console.error('Error creating task:', error);
            setLoading(false);
        } finally {
            setLoading(false);
        }

    };

    const handleSubmit = async () => {
        setError(null);

        // Input validation
        if (!taskData.title.trim()) {
            setError('Title is required.')
            return;
        }
        if (!taskData.description.trim()) {
            setError('Description is required.');
            return;
        }

        if (!taskData.dueDate) {
            setError('Due date is required.');
            return;
        }

        if (taskData.assignedTo?.length === 0) {
            setError('Task not assigned to any member');
            return;
        }

        if (taskData.todoChecklist?.length === 0) {
            setError('Add atleast one todo task');
            return;
        }

        if (taskId) {
            updateTask();
            return;
        }
        createTask();
    }

    // get Task info by ID
    const getTaskDetailsById = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.TASKS.GET_TASK_BY_ID(taskId));

            if (response.data) {
                const taskInfo = response.data;
                setCurrentTask(taskInfo);

                setTaskData((prevState) => ({
                    title: taskInfo.title,
                    description: taskInfo.description,
                    priority: taskInfo.priority,
                    dueDate: taskInfo.dueDate ? moment(taskInfo.dueDate).format('YYYY-MM-DD') : null,
                    assignedTo: taskInfo?.assignedTo?.map((item) => item?._id) || [],
                    todoChecklist: taskInfo?.todoCheckList?.map((item) => item?.text) || [],
                    attachments: taskInfo?.attachments || [],
                }));
            }
        } catch (error) {
            console.error('Error fetcing users:', error);
        }
    };

    // Delete Task
    const deleteTask = async () => {
        try {
            await axiosInstance.delete(API_PATHS.TASKS.DELETE_TASK(taskId));

            setOpenDeleteAlert(false);
            toast.success('Expense details deleted successfully');
            navigate('/admin/tasks');
        } catch (error) {
            console.error('Error deleting expense:', error.response?.data?.message || error.message);
        }
    };


    useEffect(() => {
        if (taskId) {
            getTaskDetailsById(taskId)
        } else if (user && user.role !== 'admin') {
            setTaskData((prev) => ({
                ...prev,
                assignedTo: prev.assignedTo.length > 0 ? prev.assignedTo : [user._id],
            }));
        }

        return () => { };
    }, [taskId, user])

    return (
        <DashboardLayout activeMenu="Create Task">
            <div className='mt-5 animate-fade-in'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
                    <div className='card-elevated col-span-1 md:col-span-3'>
                        <div className='flex items-center justify-between mb-6'>
                            <h2 className='text-xl md:text-2xl font-semibold' style={{ color: 'var(--color-text)' }}>
                                {taskId ? 'Update Task' : 'Create Task'}
                            </h2>

                            {taskId && (
                                <button className='flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border cursor-pointer transition-all duration-200'
                                    onClick={() => setOpenDeleteAlert(true)}
                                    style={{
                                        color: 'var(--color-error)',
                                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                        borderColor: 'rgba(239, 68, 68, 0.2)',
                                    }}
                                >
                                    <LuTrash2 className='text-base' /> Delete
                                </button>
                            )}
                        </div>

                        <div className='space-y-5'>
                            <div>
                                <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                    Task Title
                                </label>

                                <input
                                    placeholder='Enter task title'
                                    className='form-input'
                                    value={taskData.title}
                                    onChange={({ target }) => handleValueChange('title', target.value)}
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                    Description
                                </label>

                                <textarea
                                    placeholder='Describe the task in detail'
                                    className='form-input'
                                    rows={4}
                                    value={taskData.description}
                                    onChange={({ target }) => handleValueChange('description', target.value)}
                                />
                            </div>

                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                        Priority
                                    </label>

                                    <SelectDropdown
                                        options={PRIORITY_DATA}
                                        value={taskData.priority}
                                        onChange={(value) => handleValueChange('priority', value)}
                                        placeholder='Select Priority'
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                        Due Date
                                    </label>

                                    <input
                                        className='form-input'
                                        value={taskData.dueDate}
                                        onChange={({ target }) => handleValueChange('dueDate', target.value)}
                                        type='date'
                                    />
                                </div>

                                {user?.role === 'admin' && (
                                    <div className='sm:col-span-2 lg:col-span-1'>
                                        <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                            Assign To
                                        </label>

                                        <SelectUsers
                                            selectedUsers={taskData.assignedTo}
                                            setSelectedUsers={(value) => {
                                                handleValueChange('assignedTo', value);
                                            }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                    TODO Checklist
                                </label>

                                <TodoListInput
                                    todoList={taskData?.todoChecklist}
                                    setTodoList={(value) =>
                                        handleValueChange('todoChecklist', value)
                                    }
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-1.5 block" style={{ color: 'var(--color-text-secondary)' }}>
                                    Add Attachments
                                </label>

                                <AddAttachmentsInputs
                                    attachments={taskData?.attachments}
                                    setAttachments={(value) => handleValueChange('attachments', value)}
                                />
                            </div>

                            {error && (
                                <div className='flex items-center gap-2 p-3 rounded-lg'
                                    style={{
                                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                        color: 'var(--color-error)',
                                        border: '1px solid',
                                        borderColor: 'rgba(239, 68, 68, 0.2)'
                                    }}
                                >
                                    <svg className='w-4 h-4 flex-shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' />
                                    </svg>
                                    <p className='text-sm'>{error}</p>
                                </div>
                            )}

                            <div className='flex justify-end pt-4 border-t mt-6' style={{ borderColor: 'var(--color-border)' }}>
                                <button
                                    className='btn-primary'
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    style={{ minWidth: '160px', opacity: loading ? 0.7 : 1 }}
                                >
                                    {loading ? (
                                        <span className='flex items-center justify-center gap-2'>
                                            <span className='spinner' />
                                            {taskId ? 'Updating...' : 'Creating...'}
                                        </span>
                                    ) : (
                                        taskId ? 'UPDATE TASK' : 'CREATE TASK'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal isOpen={openDeleteAlert} onClose={() => setOpenDeleteAlert(false)} title='Delete Task'>
                <DeleteAlert content='Are you sure you want to delete this task?' onDelete={() => deleteTask()} />
            </Modal>

        </DashboardLayout>
    )
}

export default CreateTask