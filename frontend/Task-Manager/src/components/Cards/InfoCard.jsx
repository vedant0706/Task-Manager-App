import React from 'react'

const InfoCard = ({ label, value, iconColor = 'primary', icon }) => {
    const colorMap = {
        primary: 'var(--color-primary)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        accent: 'var(--color-accent)',
    };

    const bgColorMap = {
        primary: 'rgba(37, 99, 235, 0.1)',
        success: 'rgba(16, 185, 129, 0.1)',
        warning: 'rgba(245, 158, 11, 0.1)',
        error: 'rgba(239, 68, 68, 0.1)',
        accent: 'rgba(6, 182, 212, 0.1)',
    };

    const color = colorMap[iconColor] || colorMap.primary;
    const bgColor = bgColorMap[iconColor] || bgColorMap.primary;

    return (
        <div className='card p-4 md:p-5 transition-all duration-300 hover:shadow-lg'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 rounded-xl flex items-center justify-center'
                        style={{ backgroundColor: bgColor }}>
                        {icon ? (
                            <icon className='w-5 h-5' style={{ color }} />
                        ) : (
                            <div className='w-2 h-4 rounded' style={{ backgroundColor: color }} />
                        )}
                    </div>
                    <div>
                        <p className='text-sm font-medium' style={{ color: 'var(--color-text-secondary)' }}>
                            {label}
                        </p>
                        <p className='text-2xl md:text-3xl font-bold' style={{ color: 'var(--color-text)' }}>
                            {value}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InfoCard