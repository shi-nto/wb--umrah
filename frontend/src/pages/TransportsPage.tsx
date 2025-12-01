import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { transportApi } from '../api';
import type { Transport } from '../types';
import { Button } from '../components/Button';
import { Search } from 'lucide-react';

export const TransportsPage: React.FC = () => {
  const navigate = useNavigate();
  const [transports, setTransports] = useState<Transport[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadTransports();
  }, []);

  const loadTransports = async () => {
    setIsLoading(true);
    try {
      const res = await transportApi.list(1, search);
      setTransports((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load transports', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      try {
        await transportApi.delete(id);
        setTransports(transports.filter(t => t.id !== id));
      } catch (err) {
        console.error('Failed to delete transport', err);
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Booked':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Transports</h1>
        <Button onClick={() => navigate('/admin/transports/new')}>Add Transport</Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex-1 flex items-center space-x-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyUp={loadTransports}
            className="flex-1 px-4 py-2 border rounded-lg"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">All Status</option>
          <option value="Available">Available</option>
          <option value="Booked">Booked</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid gap-4">
          {transports.map((transport) => (
            <div key={transport.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{transport.type} - {transport.provider}</h3>
                  <p className="text-gray-600">{transport.depart_city} → {transport.arrive_city}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(transport.status)}`}>
                  {transport.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-gray-500">Departure</p>
                  <p className="font-semibold">{new Date(transport.depart_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Arrival</p>
                  <p className="font-semibold">{new Date(transport.arrive_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Price</p>
                  <p className="font-semibold">${transport.price}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => navigate(`/admin/transports/${transport.id}`)}>Edit</Button>
                <Button onClick={() => handleDelete(transport.id)} variant="danger">Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
