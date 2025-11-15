
import React from 'react';
import { MOCK_STAFF } from '../constants';
import { MailIcon } from '../components/icons';

const StaffPage: React.FC = () => {
    return (
        <div className="bg-gray-100 min-h-full">
             <div className="p-4 bg-gray-100 border-b">
                <h2 className="text-lg font-bold text-gray-800">Staff Directory</h2>
                <p className="text-sm text-gray-600">Gus Machado College of Business</p>
            </div>
            <div className="p-4 space-y-4">
                {MOCK_STAFF.map(staff => (
                    <div key={staff.id} className="bg-white rounded-lg shadow-md p-4 flex items-start space-x-4">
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
                ))}
            </div>
        </div>
    );
};

export default StaffPage;
