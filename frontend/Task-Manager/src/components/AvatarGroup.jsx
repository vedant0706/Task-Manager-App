import React from 'react'
import { getImageUrl } from '../utils/helper'

const AvatarGroup = ({ avatars, maxVisible = 3 }) => {
    return (
        <div className='flex items-center'>
            {avatars.slice(0, maxVisible).map((avatar, index) => (
                <img
                    key={index}
                    src={getImageUrl(avatar)}
                    alt={`Avatar ${index}`}
                    className='w-9 h-9 rounded-full border-2 -ml-3 first:ml-0 object-cover'
                    style={{ borderColor: 'var(--color-bg-secondary)' }}
                />
            ))}
            {avatars.length > maxVisible && (
                <div className='w-9 h-9 flex items-center justify-center text-sm font-medium rounded-full border-2 -ml-3'
                    style={{
                        backgroundColor: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                        borderColor: 'var(--color-bg-secondary)',
                    }}
                >
                    +{avatars.length - maxVisible}
                </div>
            )}
        </div>
    )
}

export default AvatarGroup