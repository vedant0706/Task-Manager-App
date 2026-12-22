import React from 'react'

const Progress = ({ progress, status }) => {
    const getColor = () => {
        switch (status) {
            case 'In Progress':
                return 'var(--color-primary)';
            case 'Completed':
                return 'var(--color-success)';
            default:
                return 'var(--color-warning)';
        }
    }

    const color = getColor();

    return (
        <div className='w-full rounded-full h-1.5' style={{ backgroundColor: 'var(--color-border)' }}>
            <div className='h-1.5 rounded-full transition-all duration-500' style={{
                width: `${progress}%`,
                backgroundColor: color,
            }} />
        </div>
    )
}

export default Progress