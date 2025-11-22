import React, { useEffect, useRef } from 'react';
import { Location } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

declare global {
  interface Window {
    L: any;
  }
}

interface MapProps {
  locations: Location[];
  className?: string;
}

const Map: React.FC<MapProps> = ({ locations, className }) => {
  const { t } = useLanguage();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  
  // Keep reference to t to use in effect, but since t changes on language switch, 
  // we need to update popups when it changes.
  
  useEffect(() => {
    if (!mapRef.current || !window.L) return;

    if (!mapInstanceRef.current) {
        const L = window.L;
        const map = L.map(mapRef.current, {
            center: [42.6807, 23.3231], 
            zoom: 13,
            scrollWheelZoom: false, 
            zoomControl: false,     
            attributionControl: false
        });
        
        mapInstanceRef.current = map;

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19,
            subdomains: 'abcd'
        }).addTo(map);

        L.control.zoom({
            position: 'bottomright'
        }).addTo(map);
    }

    const map = mapInstanceRef.current;
    const L = window.L;

    map.eachLayer((layer: any) => {
        if (layer instanceof L.Marker) {
            map.removeLayer(layer);
        }
    });

    const createLampIcon = () => L.divIcon({
        className: 'custom-lamp-pin',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-4 h-4 bg-lamp-gold rounded-full shadow-[0_0_15px_rgba(255,183,0,0.8),0_0_30px_rgba(255,183,0,0.4)] border-2 border-white"></div>
            <div class="absolute w-12 h-12 bg-lamp-gold/10 rounded-full animate-pulse pointer-events-none"></div>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -15]
    });

    const markers: any[] = [];
    locations.forEach((loc) => {
        const marker = L.marker([loc.coordinates.lat, loc.coordinates.lng], {
            icon: createLampIcon()
        }).addTo(map);

        const popupContent = `
          <div style="text-align: center;">
            <h3 style="margin: 0 0 4px 0; color: #ffb700; font-family: 'Playfair Display', serif; font-size: 14px; font-weight: bold;">
              ${loc.name}
            </h3>
            <p style="margin: 0; color: #a8a29e; font-family: 'Inter', sans-serif; font-size: 11px;">
              ${loc.address}
            </p>
            <div style="margin-top: 8px; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #fff; opacity: 0.6;">
              ${t.map.directions}
            </div>
          </div>
        `;

        marker.bindPopup(popupContent, {
            closeButton: false,
            className: 'lamp-popup-container'
        });

        marker.on('mouseover', function (e: any) {
            this.openPopup();
        });
        
        marker.on('mouseout', function (e: any) {
            this.closePopup();
        });

        marker.on('click', () => {
             window.open(`https://www.google.com/maps/search/?api=1&query=${loc.coordinates.lat},${loc.coordinates.lng}`, '_blank');
        });

        markers.push(marker);
    });

    if (markers.length > 0) {
        const group = new L.FeatureGroup(markers);
        map.fitBounds(group.getBounds(), { padding: [80, 80] });
    }

    return () => {};
  }, [locations, t]); // Update when translations change

  return (
    <div className={`relative w-full h-full rounded-xl overflow-hidden bg-[#0f0f11] ${className}`}>
        <div ref={mapRef} className="w-full h-full z-10 relative"></div>
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.9)] z-20"></div>
        <style>{`
            .leaflet-container {
                background: #0f0f11 !important;
                font-family: 'Inter', sans-serif;
            }
            .lamp-popup-container .leaflet-popup-content-wrapper {
                background: rgba(28, 28, 31, 0.95);
                border: 1px solid rgba(255, 183, 0, 0.3);
                border-radius: 8px;
                box-shadow: 0 10px 30px -5px rgba(0,0,0,0.8);
                padding: 0;
            }
            .lamp-popup-container .leaflet-popup-tip {
                background: rgba(28, 28, 31, 0.95);
                border: 1px solid rgba(255, 183, 0, 0.3);
            }
            .leaflet-popup-content {
                margin: 12px 16px;
                line-height: 1.4;
            }
            .leaflet-control-attribution {
                background: rgba(0,0,0,0.5) !important;
                color: #666 !important;
                font-size: 9px;
            }
            .leaflet-control-attribution a {
                color: #888 !important;
            }
        `}</style>
    </div>
  );
};

export default Map;
