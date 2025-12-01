import React, { useEffect, useState } from 'react';

import type { Package } from '../types';
// Modal import removed
import { useNavigate } from 'react-router-dom';
import { reservationApi } from '../api/reservations';
import type { Reservation } from '../types';
import { Button } from '../components/Button';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const ReservationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  // Modal-related state removed
  const [packages, setPackages] = useState<Package[]>([]);

  useEffect(() => {
    loadReservations();
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const response = await packageApi.list();
      setPackages(response.data);
    } catch (error) {
      setPackages([]);
    }
  };
  // doesPackExist removed

  // handleOpenPackModal removed

  // handleCreatePack removed

  const loadReservations = async () => {
    setIsLoading(true);
    try {
      const response = await reservationApi.list(1);
      setReservations(response.data);
    } catch (error) {
      console.error('Failed to load reservations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this reservation?')) return;
    try {
      await reservationApi.delete(id);
      loadReservations();
    } catch (error) {
      console.error('Failed to delete reservation:', error);
    }
  };

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
        <div className="flex items-center gap-4">
          <Button onClick={() => navigate('/admin/reservations/create')} className="flex items-center space-x-2">
            <Plus size={20} />
            <span>Add Reservation</span>
          </Button>
          {/* Circular Add Pack Button removed */}
        </div>
      </div>
      {/* Modal for creating a new pack removed */}

      <div className="bg-white rounded-lg p-4 shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search reservations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : reservations.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No reservations found</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Pilgrim</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Package</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Room</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Total</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{r.pilgrim?.full_name ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{r.package?.type_pack ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{r.room?.type ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{r.total_prix}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{r.selectionne ? 'Selected' : 'Pending'}</td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button onClick={() => navigate(`/admin/reservations/${r.id}/edit`)} className="p-2 text-blue-600 hover:bg-blue-50 rounded transition" title="Edit">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(r.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition" title="Delete">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
