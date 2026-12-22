import React from 'react'

const DeleteAlert = ({ content, onDelete }) => {

    return (
        <div>
            <p className='text-sm' style={{ color: 'var(--color-text-secondary)' }}>{content}</p>

            <div className='flex justify-end gap-3 mt-6'>
                <button type='button' className='btn-secondary' onClick={onDelete}>
                    Delete
                </button>
            </div>
        </div>
    )
}

export default DeleteAlert