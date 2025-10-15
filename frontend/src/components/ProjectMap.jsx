import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import { Building2, MapPin, DollarSign, TrendingUp } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const ProjectMap = ({ agencies = [], projects = [], height = '500px' }) => {
  // India center coordinates
  const center = [20.5937, 78.9629];
  const zoom = 5;

  // Create custom icons for different agency types
  const getMarkerColor = (type) => {
    switch (type) {
      case 'Implementing':
        return '#3b82f6'; // blue
      case 'Executing':
        return '#8b5cf6'; // purple
      case 'Technical Support':
        return '#6366f1'; // indigo
      default:
        return '#6b7280'; // gray
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return '#10b981'; // green
      case 'Under Review':
        return '#f59e0b'; // yellow
      case 'Inactive':
        return '#6b7280'; // gray
      default:
        return '#ef4444'; // red
    }
  };

  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm" style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Agency Markers */}
        {agencies.map((agency) => (
          agency.location && (
            <CircleMarker
              key={agency._id}
              center={[agency.location.lat, agency.location.lng]}
              radius={Math.max(8, agency.linked_projects)}
              fillColor={getMarkerColor(agency.type)}
              fillOpacity={0.6}
              color="#fff"
              weight={2}
            >
              <Popup className="custom-popup">
                <div className="p-2 min-w-[250px]">
                  {/* Agency Header */}
                  <div className="flex items-start gap-2 mb-3 pb-3 border-b">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {agency.name}
                      </h3>
                      <p className="text-xs text-gray-500">{agency.agency_code}</p>
                    </div>
                  </div>

                  {/* Agency Details */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className={`badge badge-xs ${
                        agency.type === 'Implementing' ? 'bg-blue-100 text-blue-800' :
                        agency.type === 'Executing' ? 'bg-purple-100 text-purple-800' :
                        'bg-indigo-100 text-indigo-800'
                      }`}>
                        {agency.type}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`badge badge-xs ${
                        agency.status === 'Active' ? 'bg-green-100 text-green-800' :
                        agency.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {agency.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-gray-600">
                      <MapPin className="w-3 h-3" />
                      <span>{agency.district}, {agency.state}</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 pt-2 mt-2 border-t">
                      <div className="text-center">
                        <p className="font-bold text-gray-900">{agency.linked_projects}</p>
                        <p className="text-[10px] text-gray-500">Projects</p>
                      </div>
                      <div className="text-center border-l border-r">
                        <p className="font-bold text-gray-900">{agency.performance_rating}</p>
                        <p className="text-[10px] text-gray-500">Rating</p>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-gray-900">{agency.success_rate}%</p>
                        <p className="text-[10px] text-gray-500">Success</p>
                      </div>
                    </div>

                    {/* Fund Info */}
                    <div className="flex items-center justify-between pt-2 mt-2 border-t">
                      <span className="text-gray-600 flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        Total Fund:
                      </span>
                      <span className="font-semibold text-gray-900">
                        ₹{(agency.total_fund_allocated / 10000000).toFixed(2)}Cr
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          )
        ))}

        {/* Project Markers (if provided) */}
        {projects.map((project) => (
          project.location && (
            <Marker
              key={project._id}
              position={[project.location.lat, project.location.lng]}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">
                    {project.project_name}
                  </h3>
                  <p className="text-xs text-gray-600 mb-2">{project.project_code}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-medium">{project.status}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Progress:</span>
                      <span className="font-medium">{project.progress_percentage}%</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
    </div>
  );
};

export default ProjectMap;
