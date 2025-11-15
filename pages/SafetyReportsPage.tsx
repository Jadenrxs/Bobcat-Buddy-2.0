import React, { useState } from 'react';
import { MOCK_SAFETY_REPORTS } from '../constants';
import { SafetyReport } from '../types';
import { PlusIcon, WarningIcon, MapPinIcon, ClockIcon, XIcon } from '../components/icons';

type NewReportData = {
    title: string;
    description: string;
    location: string;
    priority: 'Low' | 'Critical';
    isAnonymous: boolean;
};

const IncidentReportModal: React.FC<{ 
    onClose: () => void;
    onAddReport: (data: NewReportData) => void;
}> = ({ onClose, onAddReport }) => {
    const [title, setTitle] = useState('Stealing');
    const [priority, setPriority] = useState<'Low' | 'Critical'>('Low');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);

    const handleReportSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!location.trim() || !description.trim()) {
            alert('Please fill out the location and description fields.');
            return;
        }
        onAddReport({ title, description, location, priority, isAnonymous });
        alert('Incident reported successfully. Thank you for keeping our campus safe.');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Report an Incident</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleReportSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="incident-type" className="block text-sm font-medium text-gray-700 mb-1">Type of Incident</label>
                            <select 
                                id="incident-type"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option>Stealing</option>
                                <option>Safety Concern</option>
                                <option>Maintenance Issue</option>
                                <option>Suspicious Activity</option>
                                <option>Medical Emergency</option>
                                <option>Other</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                            <select 
                                id="priority"
                                value={priority}
                                onChange={(e) => setPriority(e.target.value as 'Low' | 'Critical')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option>Low</option>
                                <option>Critical</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input 
                                type="text" 
                                id="location" 
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="e.g., Near the main library" 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea 
                                id="description" 
                                rows={3} 
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Please provide details..." 
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            ></textarea>
                        </div>
                         <div className="flex items-center">
                            <input 
                                id="anonymous" 
                                type="checkbox"
                                checked={isAnonymous}
                                onChange={(e) => setIsAnonymous(e.target.checked)}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
                            />
                            <label htmlFor="anonymous" className="ml-2 block text-sm text-gray-900">Submit anonymously</label>
                        </div>
                    </div>
                    <div className="mt-6">
                         <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200">
                            Submit Report
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const SafetyReportCard: React.FC<{ report: SafetyReport }> = ({ report }) => {
    const priorityColor = report.priority === 'Critical' ? 'border-red-500' : 'border-blue-500';
    const priorityIconColor = report.priority === 'Critical' ? 'text-red-500 bg-red-100' : 'text-blue-500 bg-blue-100';

    return (
        <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${priorityColor} flex space-x-4`}>
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${priorityIconColor}`}>
                <WarningIcon className="w-6 h-6" />
            </div>
            <div className="flex-1">
                <h3 className="font-bold text-gray-800">{report.title}</h3>
                <p className="text-sm text-gray-600">{report.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {report.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-1 text-xs text-gray-500">
                    <div className="flex items-center">
                        <MapPinIcon className="w-3.5 h-3.5 mr-2"/>
                        <span>{report.location}</span>
                    </div>
                    <div className="flex items-center">
                        <ClockIcon className="w-3.5 h-3.5 mr-2"/>
                        <span>{report.timestamp}</span>
                    </div>
                     <p className="pt-1"><span className="font-semibold">Reported by:</span> {report.reportedBy}</p>
                </div>
            </div>
        </div>
    );
};

const SafetyReportsPage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [reports, setReports] = useState<SafetyReport[]>(MOCK_SAFETY_REPORTS);

    const handleAddReport = (data: NewReportData) => {
        const newReport: SafetyReport = {
            id: reports.length + 1 + Date.now(), // More unique ID
            title: data.title,
            description: data.description,
            location: data.location,
            timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
            reportedBy: data.isAnonymous ? 'Anonymous' : 'alex.johnson@stu.edu', // Mock signed-in user
            priority: data.priority,
            tags: ['Reported', 'Pending Review'],
        };
        setReports(prevReports => [newReport, ...prevReports]);
    };

    return (
        <div className="bg-gray-100 min-h-full">
            <div className="sticky top-0 bg-white z-10 p-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">Safety Reports</h2>
            </div>

            <div className="p-4">
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center justify-center mb-4"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Report an Incident
                </button>

                <div className="space-y-4">
                    {reports.map(report => (
                        <SafetyReportCard key={report.id} report={report} />
                    ))}
                </div>
            </div>

            {isModalOpen && <IncidentReportModal onClose={() => setIsModalOpen(false)} onAddReport={handleAddReport} />}
        </div>
    );
};

export default SafetyReportsPage;