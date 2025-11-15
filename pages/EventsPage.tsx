import React, { useState, useMemo } from 'react';
import { MOCK_EVENTS } from '../constants';
import { Event } from '../types';
import { ArrowLeftIcon, CalendarIcon, MailIcon, MapPinIcon, ShareIcon, UserIcon, UsersIcon } from '../components/icons';

type FilterType = 'All' | 'By Major' | 'Educational' | 'Social' | 'Sports' | 'Business' | 'Off-Campus';

const EventDetailModal: React.FC<{ event: Event; onClose: () => void; onRsvp: (id: number) => void; isAttending: boolean; }> = ({ event, onClose, onRsvp, isAttending }) => {
    return (
        <div className="fixed inset-0 z-50 bg-gray-100 animate-fade-in">
            <div className="h-full w-full overflow-y-auto">
                {/* Header Section */}
                <div className="relative h-56 w-full">
                    <img src={event.image} alt={event.title} className="absolute h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
                        <button onClick={onClose} className="bg-white/80 rounded-full p-2 text-gray-800 hover:bg-white">
                            <ArrowLeftIcon className="w-6 h-6" />
                        </button>
                        <button onClick={() => alert('Share functionality to be added!')} className="bg-white/80 rounded-full p-2 text-gray-800 hover:bg-white">
                            <ShareIcon className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="absolute bottom-0 p-4 text-white">
                        <span className="bg-white/20 text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm">{event.category}</span>
                        <h1 className="text-2xl font-bold mt-2 text-shadow">{event.title}</h1>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-4 space-y-4 bg-gray-100">
                    <div className="bg-white rounded-lg shadow-sm p-4 space-y-3">
                         <div className="flex items-center text-gray-700">
                            <CalendarIcon className="w-5 h-5 mr-3 text-red-500" />
                            <div>
                                <p className="font-semibold">Date</p>
                                <p className="text-sm">{event.date}</p>
                            </div>
                        </div>
                         <div className="flex items-center text-gray-700">
                            <UserIcon className="w-5 h-5 mr-3 text-blue-500" />
                             <div>
                                <p className="font-semibold">Time</p>
                                <p className="text-sm">{event.time}</p>
                            </div>
                        </div>
                        <div className="flex items-center text-gray-700">
                            <MapPinIcon className="w-5 h-5 mr-3 text-green-500" />
                             <div>
                                <p className="font-semibold">Location</p>
                                <p className="text-sm">{event.location}</p>
                            </div>
                        </div>
                         <div className="flex items-center text-gray-700">
                            <UsersIcon className="w-5 h-5 mr-3 text-purple-500" />
                             <div>
                                <p className="font-semibold">Organizer</p>
                                <p className="text-sm">{event.organizer}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-4">
                        <h2 className="font-bold text-lg mb-2">About the Event</h2>
                        <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
                    </div>
                    
                    <button
                        onClick={() => onRsvp(event.id)}
                        className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 text-center ${
                            isAttending 
                                ? 'bg-gray-500 hover:bg-gray-600' 
                                : 'bg-red-500 hover:bg-red-600'
                        }`}
                    >
                        {isAttending ? "Cancel RSVP" : "I'm Going!"}
                    </button>

                    <div className="bg-white rounded-lg shadow-sm p-4">
                        <h2 className="font-bold text-lg mb-2">Who's Attending ({event.attendees.length})</h2>
                        {event.attendees.length > 0 ? (
                            <ul className="space-y-2">
                                {event.attendees.map(attendee => (
                                    <li key={attendee.id} className="flex justify-between items-center text-base bg-gray-50 p-3 rounded-md">
                                        <span className="font-medium text-gray-800">{attendee.name}</span>
                                        <a href={`mailto:${attendee.email}`} title={`Email ${attendee.name}`} className="text-gray-400 hover:text-[#002D5D]">
                                            <MailIcon className="w-5 h-5" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 text-sm">Be the first to join!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


const EventCard: React.FC<{ event: Event; onSelect: () => void; }> = ({ event, onSelect }) => {
    return (
        <div onClick={onSelect} className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl mb-4 cursor-pointer">
            <img src={event.image} alt={event.title} className="w-full h-40 object-cover" />
            <div className="p-4">
                <p className="text-sm font-semibold text-[#8C1830]">{event.category.toUpperCase()}</p>
                <h3 className="text-xl font-bold text-gray-900 mt-1">{event.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{event.date} @ {event.time}</p>
                <p className="text-sm text-gray-700 mt-2 truncate">{event.location}</p>
            </div>
        </div>
    );
};


const EventsPage: React.FC = () => {
    const [filter, setFilter] = useState<FilterType>('All');
    const [attendingIds, setAttendingIds] = useState<Set<number>>(new Set());
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const userMajor = 'Business'; // Mock user major

    const handleRsvp = (eventId: number) => {
        setAttendingIds(prevIds => {
            const newIds = new Set(prevIds);
            if (newIds.has(eventId)) {
                newIds.delete(eventId);
            } else {
                newIds.add(eventId);
            }
            return newIds;
        });
    };

    const filteredEvents = useMemo(() => {
        if (filter === 'All') return MOCK_EVENTS;
        if (filter === 'By Major') return MOCK_EVENTS.filter(event => event.major === userMajor);
        return MOCK_EVENTS.filter(event => event.category === filter);
    }, [filter, userMajor]);

    const filters: FilterType[] = ['All', 'By Major', 'Business', 'Educational', 'Social', 'Sports', 'Off-Campus'];

    return (
        <div className="bg-gray-100 min-h-full">
            <div className="p-4 sticky top-0 bg-gray-100 z-10 border-b">
                 <h2 className="text-lg font-bold text-gray-800">Campus Events</h2>
                <div className="mt-2 flex space-x-2 overflow-x-auto pb-2 -mb-2">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 text-sm font-semibold rounded-full whitespace-nowrap transition-colors ${
                                filter === f 
                                ? 'bg-[#002D5D] text-white shadow' 
                                : 'bg-white text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>
            <div className="p-4">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map(event => (
                        <EventCard 
                            key={event.id} 
                            event={event}
                            onSelect={() => setSelectedEvent(event)}
                        />
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-600">No events found for this category.</p>
                    </div>
                )}
            </div>

            {selectedEvent && (
                <EventDetailModal 
                    event={selectedEvent}
                    onClose={() => setSelectedEvent(null)}
                    onRsvp={handleRsvp}
                    isAttending={attendingIds.has(selectedEvent.id)}
                />
            )}
        </div>
    );
};

export default EventsPage;