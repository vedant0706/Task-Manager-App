import React from 'react'

const Modal = ({ children, isOpen, onClose, title }) => {

    if (!isOpen) return;

    return (
        <div className='fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden animate-fade-in'
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
            <div className='relative p-4 w-full max-w-2xl max-h-full'>
                {/* Modal content */}
                <div className='relative rounded-2xl shadow-2xl animate-slide-up' style={{ backgroundColor: 'var(--color-card)' }}>
                    {/* Modal header */}
                    <div className='flex items-center justify-between p-4 md:p-5 border-b rounded-t-2xl'
                        style={{ borderColor: 'var(--color-border)' }}>
                        <h3 className='text-lg font-semibold' style={{ color: 'var(--color-text)' }}>
                            {title}
                        </h3>

                        <button type='button' className='text-muted hover:text-text rounded-lg p-2 inline-flex justify-center items-center cursor-pointer transition-colors'
                            onClick={onClose}
                            style={{ color: 'var(--color-text-muted)' }}
                        >
                            <svg className='w-5 h-5' aria-hidden='true' xmlns='https://www.w3.org/2000/svg' fill='none' viewBox='0 0 14 14'>
                                <path stroke='currentColor'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth='2'
                                    d='m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6'
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Modal body */}
                    <div className='p-4 md:p-5 space-y-4'>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Modal