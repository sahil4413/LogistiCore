import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { useEffect } from 'react';
import L from 'leaflet';

// Fix default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = ({ shipments, disruptions, selectedShipment, onShipmentSelect }) => {
  // Create custom icons
  const shipmentIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const disruptionIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const selectedIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  return (
    <div className="w-full h-full">
      <MapContainer
        center={[20.5937, 78.9629]} // Center on India
        zoom={5}
        style={{ height: '100%', width: '100%' }}
        className="rounded-lg"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Shipment Markers */}
        {shipments.map((shipment) => (
          <Marker
            key={shipment.id}
            position={[shipment.currentLat, shipment.currentLng]}
            icon={selectedShipment?.id === shipment.id ? selectedIcon : shipmentIcon}
            eventHandlers={{
              click: () => onShipmentSelect(shipment),
            }}
          >
            <Popup>
              <div className="text-black">
                <h3 className="font-semibold">{shipment.id}</h3>
                <p>{shipment.origin} → {shipment.destination}</p>
                <p>Status: {shipment.status}</p>
                {shipment.delay && <p className="text-red-600">Delayed</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Disruption Markers */}
        {disruptions.map((disruption) => (
          <Marker
            key={disruption.id}
            position={[disruption.lat, disruption.lng]}
            icon={disruptionIcon}
          >
            <Popup>
              <div className="text-black">
                <h3 className="font-semibold text-red-600">{disruption.type}</h3>
                <p>{disruption.location}</p>
                <p>{disruption.description}</p>
                <p>Severity: {disruption.severity}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Selected Shipment Route */}
        {selectedShipment && (
          <Polyline
            positions={selectedShipment.route}
            color="green"
            weight={3}
            opacity={0.7}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapComponent;