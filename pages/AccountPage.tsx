import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { CameraIcon } from '../components/icons';
import { UserProfile } from '../types';

const AccountPage: React.FC = () => {
    const { user, onLogout, onUpdateUser } = useOutletContext<{ user: UserProfile, onLogout: () => void, onUpdateUser: (user: UserProfile) => void }>();
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState<UserProfile>(user);
    
    useEffect(() => {
        // When the user prop changes (e.g., after an update), reset the edit form
        setEditData(user);
    }, [user]);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        onUpdateUser(editData);
        setIsEditing(false);
        alert('Profile updated successfully!');
    };
    
    const handleCancel = () => {
        setEditData(user);
        setIsEditing(false);
    };

    if (!user) {
        return <div>Loading...</div>; // Or some other loading state
    }

    return (
        <div className="bg-gray-100 min-h-full p-4">
             <div className="p-4 bg-white border-b rounded-t-lg">
                <h2 className="text-lg font-bold text-gray-800">My Account</h2>
            </div>
            <div className="bg-white rounded-b-lg shadow-md p-6">
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <img src={isEditing ? editData.profilePictureUrl : user.profilePictureUrl} alt="Profile" className="w-24 h-24 rounded-full object-cover mb-4 ring-4 ring-white ring-offset-2"/>
                        {isEditing && (
                            <button 
                                onClick={() => alert('This would open a file picker to upload a new photo.')} 
                                className="absolute bottom-4 -right-1 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                                aria-label="Change profile picture"
                            >
                                <CameraIcon className="w-5 h-5 text-gray-600" />
                            </button>
                        )}
                    </div>
                    
                    {isEditing ? (
                        <input 
                            type="text" 
                            name="name" 
                            value={editData.name} 
                            onChange={handleInputChange} 
                            className="text-xl font-bold text-gray-900 bg-gray-100 border rounded-md text-center p-1"
                        />
                    ) : (
                        <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                    )}
                    {isEditing ? (
                         <input 
                            type="email" 
                            name="email" 
                            value={editData.email} 
                            onChange={handleInputChange} 
                            className="text-gray-600 bg-gray-100 border rounded-md text-center p-1 mt-1 text-sm"
                        />
                    ) : (
                        <p className="text-gray-600">{user.email}</p>
                    )}
                </div>

                <div className="w-full mt-6 pt-6 border-t space-y-4">
                    <h4 className="font-semibold text-gray-700">Profile Information</h4>
                    
                    <div className="flex justify-between items-center text-gray-700">
                        <span>Student ID:</span>
                        {isEditing ? (
                            <input
                                type="text"
                                name="studentId"
                                value={editData.studentId}
                                onChange={handleInputChange}
                                className="font-semibold bg-gray-100 border rounded-md p-1 text-right w-1/2"
                            />
                        ) : (
                            <span className="font-semibold">{user.studentId}</span>
                        )}
                    </div>
                    <div className="flex justify-between items-center text-gray-700">
                        <span>Major:</span>
                        {isEditing ? (
                            <input
                                type="text"
                                name="major"
                                value={editData.major}
                                onChange={handleInputChange}
                                className="font-semibold bg-gray-100 border rounded-md p-1 text-right w-1/2"
                            />
                        ) : (
                            <span className="font-semibold">{user.major}</span>
                        )}
                    </div>
                    <div className="flex justify-between items-center text-gray-700">
                        <span>Year:</span>
                        {isEditing ? (
                             <select
                                name="year"
                                value={editData.year}
                                onChange={handleInputChange}
                                className="font-semibold bg-gray-100 border rounded-md p-1 text-right w-1/2"
                            >
                                <option value="Freshman">Freshman</option>
                                <option value="Sophomore">Sophomore</option>
                                <option value="Junior">Junior</option>
                                <option value="Senior">Senior</option>
                            </select>
                        ) : (
                            <span className="font-semibold">{user.year}</span>
                        )}
                    </div>

                    <div className="pt-2">
                        <h4 className="font-semibold text-gray-700 mb-2">Biography</h4>
                        {isEditing ? (
                            <textarea name="bio" value={editData.bio} onChange={handleInputChange} rows={4} className="w-full text-sm text-gray-600 bg-gray-100 border rounded-md p-2" />
                        ) : (
                            <p className="text-sm text-gray-600">{user.bio || "No biography set."}</p>
                        )}
                    </div>
                </div>

                {isEditing ? (
                    <div className="mt-8 flex space-x-2">
                         <button
                            onClick={handleCancel}
                            className="w-full bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200"
                        >
                            Save Changes
                        </button>
                    </div>
                ) : (
                    <div className="mt-8 space-y-2">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="w-full bg-[#002D5D] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#8C1830] transition-colors duration-200"
                        >
                            Edit Profile
                        </button>
                        <button
                            onClick={onLogout}
                            className="w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-200"
                        >
                            Sign Out
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AccountPage;
