import React, { useState } from 'react'
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

const TodoListInput = ({ todoList, setTodoList }) => {

    const [option, setOption] = useState('');

    // Function to handle adding an option
    const handleAddOption = () => {
        if (option.trim()) {
            setTodoList([...todoList, option.trim()]);
            setOption("");
        }
    };

    // Function to handle deleting an option
    const handleDeleteOption = (index) => {
        const updatedArr = todoList.filter((_, idx) => idx !== index);
        setTodoList(updatedArr);
    };

    return (
        <div>
            {todoList.map((item, index) => (
                <div key={item} className='flex justify-between px-3 py-2 rounded-lg mb-2 mt-2 items-center transition-colors'
                    style={{
                        backgroundColor: 'var(--color-bg-secondary)',
                        borderColor: 'var(--color-border)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                    }}
                >
                    <p className='text-sm' style={{ color: 'var(--color-text)' }}>
                        <span className='text-xs font-medium mr-2' style={{ color: 'var(--color-text-muted)' }}>
                            {index < 9 ? `0${index + 1}` : index + 1}
                        </span>
                        {item}
                    </p>

                    <button className='p-1.5 rounded-lg cursor-pointer transition-colors'
                        onClick={() => handleDeleteOption(index)}
                        style={{ color: 'var(--color-text-muted)' }}
                    >
                        <HiOutlineTrash className='w-4 h-4' />
                    </button>
                </div>
            ))}

            <div className='flex items-center gap-3 mt-4'>
                <input
                    type="text"
                    placeholder='Enter Task'
                    value={option}
                    onChange={({ target }) => setOption(target.value)}
                    className='form-input'
                    style={{ marginTop: 0, width: '100%' }}
                />

                <button className='add-btn text-nowrap' onClick={handleAddOption}>
                    <HiMiniPlus className='text-lg' /> Add
                </button>
            </div>
        </div>
    )
}

export default TodoListInput