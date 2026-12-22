import React from 'react'

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className='rounded-lg p-3' style={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid',
                borderColor: 'var(--color-border)',
                boxShadow: '0 10px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
            }}>
                <p className='text-xs font-semibold mb-1' style={{ color: 'var(--color-text)' }}>
                    {payload[0].name}
                </p>
                <p className='text-sm' style={{ color: 'var(--color-text-secondary)' }}>
                    Count: <span className='font-medium' style={{ color: 'var(--color-text)' }}>{payload[0].value}</span>
                </p>
            </div>
        )
    }
}

export default CustomTooltip