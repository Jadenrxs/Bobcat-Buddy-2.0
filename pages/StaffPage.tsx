
import React, { useState, useMemo } from 'react';
import { MOCK_STAFF } from '../constants';
import { MailIcon, SearchIcon } from '../components/icons';

const StaffPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStaff = useMemo(() => {
        if (!searchTerm.trim()) {
            return MOCK_STAFF;
        }
        return MOCK_STAFF.filter(staff =>
            staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            staff.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            staff.department.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div className="bg-gray-100 min-h-full">
            <div className="p-4 bg-gray-100 border-b sticky top-0 z-10">
                <h2 className="text-lg font-bold text-gray-800">Staff Directory</h2>
                <p className="text-sm text-gray-600">Gus Machado College of Business</p>
                <div className="mt-4 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by name, title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#002D5D]"
                        aria-label="Search staff directory"
                    />
                </div>
            </div>
            <div className="p-4 space-y-4">
                {filteredStaff.length > 0 ? (
                    filteredStaff.map(staff => (
                        <div key={staff.id} className="bg-white rounded-lg shadow-md p-4 flex items-start space-x-4 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
                            <img src={staff.imageUrl} alt={staff.name} className="w-20 h-20 rounded-full object-cover border-2 border-gray-200" />
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900">{staff.name}</h3>
                                <p className="text-sm font-semibold text-[#8C1830]">{staff.title}</p>
                                <p className="text-sm text-gray-600">{staff.department}</p>
                                <div className="mt-2 pt-2 border-t text-xs text-gray-700 space-y-1">
                                    <p><strong>Office:</strong> {staff.office}</p>
                                    <p><strong>Hours:</strong> {staff.officeHours}</p>
                                    <p><strong>Phone:</strong> {staff.phone}</p>
                                </div>
                            </div>
                            <a href={`mailto:${staff.email}`} className="text-gray-400 hover:text-[#002D5D] p-2">
                               <MailIcon className="w-6 h-6"/>
                            </a>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-600">No staff members found for "{searchTerm}".</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffPage;