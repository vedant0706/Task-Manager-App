import React from 'react'

const TaskStatusTabs = ({ tabs, activeTab, setActiveTab }) => {
    return (
        <div className='my-2'>
            <div className='flex gap-1' style={{ backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '12px', padding: '4px' }}>
                {tabs.map((tab) => (
                    <button
                        key={tab.label}
                        className={`relative px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 ${activeTab === tab.label ? '' : 'hover:bg-transparent'}`}
                        onClick={() => setActiveTab(tab.label)}
                        style={{
                            backgroundColor: activeTab === tab.label ? 'var(--color-primary)' : 'transparent',
                            color: activeTab === tab.label ? 'white' : 'var(--color-text-secondary)',
                        }}
                    >
                        <div className='flex items-center gap-2'>
                            <span>{tab.label}</span>
                            <span className='text-xs px-2 py-0.5 rounded-full' style={{
                                backgroundColor: activeTab === tab.label ? 'rgba(255,255,255,0.2)' : 'var(--color-bg-secondary)',
                                color: activeTab === tab.label ? 'white' : 'var(--color-text-secondary)',
                                border: '1px solid',
                                borderColor: activeTab === tab.label ? 'transparent' : 'var(--color-border)',
                            }}>
                                {tab.count}
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default TaskStatusTabs