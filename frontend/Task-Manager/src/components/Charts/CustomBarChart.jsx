import React from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';

const CustomBarChart = ({ data }) => {

    const getBarColor = (entry) => {
        switch (entry?.priority) {
            case 'Low':
                return 'var(--color-success)';

            case 'Medium':
                return 'var(--color-warning)';

            case 'High':
                return 'var(--color-error)';

            default:
                return 'var(--color-primary)';
        }
    };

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
                        {payload[0].payload.priority}
                    </p>
                    <p className='text-sm' style={{ color: 'var(--color-text-secondary)' }}>
                        Count: {' '}
                        <span className='font-medium' style={{ color: 'var(--color-text)' }}>
                            {payload[0].payload.count}
                        </span>
                    </p>
                </div>
            );
        }
        return null;
    }

    return (
        <div className='mt-6'>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke={({ color: 'var(--color-border)' })} vertical={false} />
                    <XAxis
                        dataKey='priority'
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        style={{ color: 'var(--color-text-muted)' }}
                    />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        style={{ color: 'var(--color-text-muted)' }}
                    />
                    <Tooltip content={CustomTooltip} cursor={{ fill: 'transparent' }} />
                    <Bar
                        dataKey='count'
                        nameKey='priority'
                        radius={[6, 6, 0, 0]}
                        maxBarWidth={40}
                    >
                        {data.map((entry, index) => (
                            <Cell key={index} fill={getBarColor(entry)} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default CustomBarChart