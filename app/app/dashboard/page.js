'use client';

import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import {
  MapPin,
  AlertTriangle,
  TrendingUp,
  Truck,
  BarChart3,
  Zap,
  Settings,
  Home
} from 'lucide-react';
import Link from 'next/link';
import { updateShipment, moveShipment } from '../../store/shipmentsSlice';
import { addDisruption } from '../../store/disruptionsSlice';
import { toast } from 'react-hot-toast';

// Dynamic import for map to avoid SSR issues
const MapComponent = dynamic(() => import('../../components/MapComponent'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center">Loading Map...</div>
});

const Dashboard = () => {
  const dispatch = useDispatch();
  const shipments = useSelector(state => state.shipments);
  const disruptions = useSelector(state => state.disruptions);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [activeTab, setActiveTab] = useState('map');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Move shipments
      shipments.forEach(shipment => {
        if (shipment.status === 'In Transit') {
          // Simple movement simulation
          const route = shipment.route;
          if (route && route.length > 1) {
            const currentIndex = Math.floor(Math.random() * route.length);
            const nextPoint = route[Math.min(currentIndex + 1, route.length - 1)];
            dispatch(moveShipment({
              id: shipment.id,
              lat: nextPoint[0] + (Math.random() - 0.5) * 0.01,
              lng: nextPoint[1] + (Math.random() - 0.5) * 0.01
            }));
          }
        }
      });

      // Randomly add disruptions
      if (Math.random() < 0.1) { // 10% chance every interval
        const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
        const types = ['Traffic Congestion', 'Weather Delay', 'Route Blockage'];
        const severities = ['low', 'medium', 'high'];
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const randomSeverity = severities[Math.floor(Math.random() * severities.length)];

        dispatch(addDisruption({
          id: `D${Date.now()}`,
          location: randomCity,
          type: randomType,
          severity: randomSeverity,
          description: `${randomType} in ${randomCity}`,
          lat: 20 + Math.random() * 20, // Approximate India coords
          lng: 70 + Math.random() * 30
        }));

        toast.error(`New disruption: ${randomType} in ${randomCity}`, {
          icon: '⚠️'
        });
      }
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [shipments, dispatch]);

  const sidebarItems = [
    { id: 'map', label: 'Shipment Map', icon: MapPin },
    { id: 'disruptions', label: 'Disruptions', icon: AlertTriangle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'insights', label: 'AI Insights', icon: Zap },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-400 border-red-400';
      case 'medium': return 'text-yellow-400 border-yellow-400';
      case 'low': return 'text-blue-400 border-blue-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const analyticsData = {
    onTimeDelivery: Math.round((shipments.filter(s => s.status === 'Delivered' && !s.delay).length / shipments.filter(s => s.status === 'Delivered').length) * 100) || 0,
    totalShipments: shipments.length,
    activeShipments: shipments.filter(s => s.status === 'In Transit').length,
    delayedShipments: shipments.filter(s => s.delay).length,
  };

  const chartData = [
    { name: 'Jan', onTime: 85, delayed: 15 },
    { name: 'Feb', onTime: 88, delayed: 12 },
    { name: 'Mar', onTime: 82, delayed: 18 },
    { name: 'Apr', onTime: 90, delayed: 10 },
  ];

  const regionData = [
    { name: 'North', disruptions: 12 },
    { name: 'South', disruptions: 8 },
    { name: 'East', disruptions: 15 },
    { name: 'West', disruptions: 6 },
  ];

  const pieData = [
    { name: 'Traffic', value: 40, color: '#8884d8' },
    { name: 'Weather', value: 30, color: '#82ca9d' },
    { name: 'Blockage', value: 20, color: '#ffc658' },
    { name: 'Other', value: 10, color: '#ff7300' },
  ];

  const aiInsights = [
    "High congestion detected in Mumbai corridor - recommend rerouting via alternate highway",
    "Weather patterns suggest potential delays in northern routes",
    "Optimal time window for Delhi-Mumbai shipments: 2-4 AM",
    "Traffic congestion in Hyderabad increasing - consider air freight for urgent deliveries"
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Sidebar */}
      <motion.div
        className="w-64 bg-gray-800 glass border-r border-gray-700 p-6"
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-8">
          <Link href="/">
            <h1 className="text-2xl font-bold text-white">LogistiCore</h1>
          </Link>
        </div>

        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-8">
          <Link href="/">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <Home className="w-5 h-5" />
              Back to Home
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white">Supply Chain Dashboard</h1>
          <p className="text-gray-400">Real-time monitoring and optimization</p>
        </div>

        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map */}
            <div className="lg:col-span-2">
              <motion.div
                className="glass p-4 rounded-lg h-96"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-xl font-semibold mb-4">Shipment Map</h2>
                <MapComponent
                  shipments={shipments}
                  disruptions={disruptions}
                  selectedShipment={selectedShipment}
                  onShipmentSelect={setSelectedShipment}
                />
              </motion.div>
            </div>

            {/* Shipment Tracker */}
            <div className="space-y-4">
              <motion.div
                className="glass p-4 rounded-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold mb-4">Active Shipments</h3>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {shipments.filter(s => s.status === 'In Transit').map((shipment) => (
                    <div
                      key={shipment.id}
                      onClick={() => setSelectedShipment(shipment)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedShipment?.id === shipment.id
                          ? 'bg-blue-600'
                          : 'bg-gray-700 hover:bg-gray-600'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{shipment.id}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          shipment.delay ? 'bg-red-600' : 'bg-green-600'
                        }`}>
                          {shipment.delay ? 'Delayed' : 'On Time'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-300">
                        {shipment.origin} → {shipment.destination}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'disruptions' && (
          <motion.div
            className="glass p-6 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold mb-6">Disruption Alerts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {disruptions.map((disruption) => (
                <div
                  key={disruption.id}
                  className={`p-4 rounded-lg border-2 ${getSeverityColor(disruption.severity)} bg-gray-800`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-semibold">{disruption.location}</span>
                  </div>
                  <p className="text-sm text-gray-300">{disruption.description}</p>
                  <div className="mt-2 text-xs uppercase font-medium">
                    Severity: {disruption.severity}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold">Analytics Dashboard</h2>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="glass p-4 rounded-lg text-center">
                <Truck className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">{analyticsData.totalShipments}</div>
                <div className="text-sm text-gray-400">Total Shipments</div>
              </div>
              <div className="glass p-4 rounded-lg text-center">
                <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">{analyticsData.onTimeDelivery}%</div>
                <div className="text-sm text-gray-400">On-Time Delivery</div>
              </div>
              <div className="glass p-4 rounded-lg text-center">
                <BarChart3 className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">{analyticsData.activeShipments}</div>
                <div className="text-sm text-gray-400">Active Shipments</div>
              </div>
              <div className="glass p-4 rounded-lg text-center">
                <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <div className="text-2xl font-bold">{analyticsData.delayedShipments}</div>
                <div className="text-sm text-gray-400">Delayed Shipments</div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Delivery Performance Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Line type="monotone" dataKey="onTime" stroke="#10B981" strokeWidth={2} />
                    <Line type="monotone" dataKey="delayed" stroke="#EF4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="glass p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Regional Disruptions</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="disruptions" fill="#F59E0B" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="glass p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Disruption Types</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="glass p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Key Metrics Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Average Delivery Time</span>
                    <span className="font-semibold">2.3 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cost Savings (Optimized Routes)</span>
                    <span className="font-semibold text-green-400">₹12,450</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbon Footprint Reduction</span>
                    <span className="font-semibold text-blue-400">8.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Customer Satisfaction</span>
                    <span className="font-semibold">94%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'insights' && (
          <motion.div
            className="glass p-6 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold mb-6">AI Insights</h2>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  className="p-4 bg-gray-800 rounded-lg border-l-4 border-blue-400"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-blue-400 mt-1" />
                    <p className="text-gray-300">{insight}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;