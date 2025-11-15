import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldIcon } from '../components/icons';

// Declare Leaflet library on the window object for TypeScript
declare const L: any;

const MapPage: React.FC = () => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<any>(null); // Use ref to hold map instance
    
    // STU Coordinates
    const STU_COORDS: [number, number] = [25.9406, -80.2393];

    useEffect(() => {
        // Ensure Leaflet is loaded and map is not already initialized
        if (typeof L !== 'undefined' && mapRef.current && !mapInstanceRef.current) {
            // Initialize map and set its view
            const map = L.map(mapRef.current).setView(STU_COORDS, 16);
            mapInstanceRef.current = map;
            
            // Add OpenStreetMap tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);

            // Add a marker for St. Thomas University
            L.marker(STU_COORDS)
             .addTo(map)
             .bindPopup('<b>St. Thomas University</b><br>16401 NW 37th Ave, Miami Gardens, FL 33054')
             .openPopup();

            // Add a marker on click event
            map.on('click', (e: any) => {
                L.marker([e.latlng.lat, e.latlng.lng]).addTo(map)
                    .bindPopup('Custom location: ' + e.latlng.lat.toFixed(4) + ', ' + e.latlng.lng.toFixed(4));
            });
        }

        // Cleanup function to remove map on component unmount
        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []); // Empty dependency array ensures this runs only once on mount

    return (
        <div ref={mapRef} className="h-full w-full relative">
            {/* Leaflet will inject the map tiles into this div. Child elements will appear on top. */}
            <Link
              to="/safety-reports"
              className="absolute bottom-6 right-4 bg-red-600 text-white rounded-full px-4 py-3 shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-transform hover:scale-105 z-[1000] flex items-center font-semibold"
              aria-label="View Safety Reports"
            >
              <ShieldIcon className="w-5 h-5 mr-2" />
              Safety Report
            </Link>
        </div>
    );
};

export default MapPage;