import React, { useState } from 'react'
import { HiMiniPlus, HiOutlineTrash } from 'react-icons/hi2';
import { LuPaperclip } from 'react-icons/lu';

const AddAttachmentsInputs = ({ attachments, setAttachments }) => {

    const [option, setOption] = useState('');

    // Function to handle adding an option
    const handleAddOption = () => {
        if (option.trim()) {
            setAttachments([...attachments, option.trim()]);
            setOption('');
        }
    };

    // Function to handle deleting an option
    const handleDeleteOption = (index) => {
        const updatedArr = attachments.filter((_, idx) => idx !== index);
        setAttachments(updatedArr);
    };

    return (
        <div>
            {attachments.map((item, index) => (
                <div key={item} className='flex justify-between px-3 py-2 rounded-lg mb-2 mt-2 items-center transition-colors'
                    style={{
                        backgroundColor: 'var(--color-bg-secondary)',
                        borderColor: 'var(--color-border)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                    }}
                >
                    <div className='flex-1 flex items-center gap-3'>
                        <LuPaperclip style={{ color: 'var(--color-primary)' }} />
                        <p className='text-sm' style={{ color: 'var(--color-text)' }}>{item}</p>
                    </div>

                    <button type='button' className='p-1.5 rounded-lg cursor-pointer transition-colors'
                        onClick={() => handleDeleteOption(index)}
                        style={{ color: 'var(--color-error)' }}
                    >
                        <HiOutlineTrash className='w-4 h-4' />
                    </button>
                </div>
            ))}

            <div className='flex items-center gap-3 mt-4'>
                <div className='flex-1 flex items-center gap-3 px-4 py-3 rounded-lg'
                    style={{
                        backgroundColor: 'var(--color-bg-secondary)',
                        borderColor: 'var(--color-border)',
                        borderWidth: '1px',
                        borderStyle: 'solid',
                    }}
                >
                    <LuPaperclip style={{ color: 'var(--color-primary)' }} />
                    <input
                        type="text"
                        placeholder='Add File Link'
                        value={option}
                        onChange={({ target }) => setOption(target.value)}
                        className='w-full text-sm bg-transparent outline-none'
                        style={{ color: 'var(--color-text)' }}
                    />
                </div>

                <button type='button' className='add-btn text-nowrap' style={{ width: 'auto' }} onClick={handleAddOption}>
                    <HiMiniPlus className='text-lg' /> Add
                </button>
            </div>
        </div>
    )
}

export default AddAttachmentsInputs