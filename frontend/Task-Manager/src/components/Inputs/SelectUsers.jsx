import React, { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { LuUsers } from 'react-icons/lu';
import Modal from '../Modal';
import AvatarGroup from '../AvatarGroup';
import { getImageUrl } from '../../utils/helper';

const SelectUsers = ({ selectedUsers, setSelectedUsers }) => {

    const [allUsers, setAllUsers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tempSelectedUsers, setTempSelectedUsers] = useState([]);

    const getAllUsers = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.USERS.GET_ALL_USERS);
            if (response.data?.length > 0) {
                setAllUsers(response.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const toggleUserSelection = (userId) => {
        setTempSelectedUsers((prev) =>
            prev.includes(userId)
                ? prev.filter((id) => id !== userId)
                : [...prev, userId]
        );
    };

    const handleAssign = () => {
        setSelectedUsers(tempSelectedUsers);
        setIsModalOpen(false);
    }

    const selectedUserAvatars = allUsers
        .filter((user) => selectedUsers.includes(user._id))
        .map((user) => user.profileImageUrl);

    useEffect(() => {
        getAllUsers();
    }, []);

    useEffect(() => {
        if (selectedUsers.length === 0) {
            setTempSelectedUsers([]);
        }

        return () => { };
    }, [selectedUsers]);

    return (
        <div>
            {selectedUserAvatars.length === 0 && (
                <button className='card-btn' onClick={() => setIsModalOpen(true)} style={{ width: '100%' }}>
                    <LuUsers className='text-sm' /> Add Members
                </button>
            )}

            {selectedUserAvatars.length > 0 && (
                <div className='cursor-pointer w-full' onClick={() => setIsModalOpen(true)}>
                    <AvatarGroup avatars={selectedUserAvatars} maxVisible={3} />
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Select Users"
            >
                <div className='space-y-4 h-[60vh] overflow-y-auto'>
                    {allUsers.map((user) => (
                        <div key={user._id} className='flex items-center gap-4 p-3 rounded-lg hover:bg-bg-tertiary cursor-pointer transition-colors'
                            onClick={() => toggleUserSelection(user._id)}
                        >
                            <img src={getImageUrl(user.profileImageUrl)} alt={user.name} className='w-10 h-10 rounded-full object-cover' />
                            <div className='flex-1 min-w-0'>
                                <p className='font-medium truncate' style={{ color: 'var(--color-text)' }}>
                                    {user.name}
                                </p>
                                <p className='text-sm truncate' style={{ color: 'var(--color-text-secondary)' }}>{user.email}</p>
                            </div>

                            <input type="checkbox"
                                checked={tempSelectedUsers.includes(user._id)}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    toggleUserSelection(user._id);
                                }}
                                className='w-4 h-4 rounded border-2 cursor-pointer accent-primary'
                                style={{ borderColor: 'var(--color-border)' }}
                            />
                        </div>
                    ))}
                </div>

                <div className='flex justify-end gap-3 pt-4 border-t mt-4' style={{ borderColor: 'var(--color-border)' }}>
                    <button className='btn-secondary' onClick={() => setIsModalOpen(false)}>
                        CANCEL
                    </button>
                    <button className='btn-primary' onClick={handleAssign}>
                        DONE
                    </button>
                </div>
            </Modal>
        </div>
    )
};

export default SelectUsers