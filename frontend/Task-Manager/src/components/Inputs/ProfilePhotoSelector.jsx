import React, { useState } from 'react'
import { useRef } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage }) => {

    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            // Upload the image state
            setImage(file);

            // Generate preview URL from the file
            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile = () => {
        inputRef.current.click();
    };

    return (
        <div className='flex justify-center mb-6'>
            <input type="file" accept='image/*' ref={inputRef} onChange={handleImageChange} className="hidden" />

            {!image ? (
                <div className="w-20 h-20 flex items-center justify-center rounded-full relative cursor-pointer"
                    style={{
                        backgroundColor: 'var(--color-primary-light)',
                    }}
                >
                    <LuUser className='text-4xl' style={{ color: 'var(--color-primary)' }} />

                    <button type='button' className='w-8 h-8 flex items-center justify-center rounded-full absolute -bottom-1 -right-1 cursor-pointer transition-colors'
                        onClick={onChooseFile}
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                        }}
                    >
                        <LuUpload className='w-4 h-4' />
                    </button>
                </div>
            ) : (
                <div className='relative'>
                    <img src={previewUrl} alt="profile photo" className='w-20 h-20 rounded-full object-cover border-4'
                        style={{ borderColor: 'var(--color-bg-secondary)' }} />
                    <button type='button' className='w-8 h-8 flex items-center justify-center rounded-full absolute -bottom-1 -right-1 transition-colors'
                        onClick={handleRemoveImage}
                        style={{
                            backgroundColor: 'var(--color-error)',
                            color: 'white',
                        }}
                    >
                        <LuTrash className='w-4 h-4' />
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProfilePhotoSelector