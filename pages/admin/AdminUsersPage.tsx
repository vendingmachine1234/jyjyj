import React, { useState } from 'react';
import type { SignupActivity } from '../../types';
import { TrashIcon, PencilIcon } from '../../components/icons';
import ConfirmationModal from '../../components/shared/ConfirmationModal';
import EditUserModal from '../../components/admin/EditUserModal';

interface AdminUsersPageProps {
    users: SignupActivity[];
    onDeleteUser: (userId: string) => void;
    onUpdateUser: (userId: string, updates: Partial<Omit<SignupActivity, 'id'>>) => void;
}

const AdminUsersPage: React.FC<AdminUsersPageProps> = ({ users, onDeleteUser, onUpdateUser }) => {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<SignupActivity | null>(null);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [userToEdit, setUserToEdit] = useState<SignupActivity | null>(null);

    const openDeleteModal = (user: SignupActivity) => {
        setUserToDelete(user);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setUserToDelete(null);
        setIsDeleteModalOpen(false);
    };

    const handleConfirmDelete = () => {
        if (userToDelete) {
            onDeleteUser(userToDelete.id);
            closeDeleteModal();
        }
    };

    const openEditModal = (user: SignupActivity) => {
        setUserToEdit(user);
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setUserToEdit(null);
        setIsEditModalOpen(false);
    };

    const handleSaveChanges = (updates: Partial<Omit<SignupActivity, 'id'>>) => {
        if (userToEdit) {
            onUpdateUser(userToEdit.id, updates);
        }
        closeEditModal();
    };
    
    return (
        <>
            <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Users</h1>
                
                <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                    <table className="w-full table-auto min-w-max">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Signed Up</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img className="h-10 w-10 rounded-full object-cover" src={user.details.avatar} alt={`${user.details.userName}'s avatar`} />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{user.details.userName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.details.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.timestamp.toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button 
                                            onClick={() => openEditModal(user)}
                                            className="text-primary hover:text-primary-dark p-2 rounded-full hover:bg-primary/10 transition-colors"
                                            aria-label={`Edit user ${user.details.userName}`}
                                        >
                                            <PencilIcon className="w-5 h-5" />
                                        </button>
                                        <button 
                                            onClick={() => openDeleteModal(user)}
                                            className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                                            aria-label={`Delete user ${user.details.userName}`}
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={handleConfirmDelete}
                title="Delete User"
                message={`Are you sure you want to delete the user "${userToDelete?.details.userName}"? This action cannot be undone.`}
            />

            {userToEdit && (
                <EditUserModal
                    isOpen={isEditModalOpen}
                    onClose={closeEditModal}
                    onSave={handleSaveChanges}
                    user={userToEdit}
                />
            )}
        </>
    );
};

export default AdminUsersPage;