import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pilgrimApi } from '../api/pilgrims';
import type { Pilgrim } from '../types';
import { Button } from '../components/Button';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const PilgrimsPage: React.FC = () => {
  const navigate = useNavigate();
  const [pilgrims, setPilgrims] = useState<Pilgrim[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [typePilgrim, setTypePilgrim] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadPilgrims();
  }, [currentPage, search, typePilgrim]);

  const loadPilgrims = async () => {
    setIsLoading(true);
    try {
      const response = await pilgrimApi.list(currentPage, search, typePilgrim);
      setPilgrims(response.data);
      setTotalPages(response.meta.last_page);
    } catch (error) {
      console.error('Failed to load pilgrims:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this pilgrim?')) {
      try {
        await pilgrimApi.delete(id);
        loadPilgrims();
      } catch (error) {
        console.error('Failed to delete pilgrim:', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Pilgrims</h1>
        <Button onClick={() => navigate('/admin/pilgrims/create')} className="flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Pilgrim</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search pilgrims..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={typePilgrim}
            onChange={(e) => {
              setTypePilgrim(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            <option value="Nouveau">Nouveau</option>
            <option value="Expérimenté">Expérimenté</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : pilgrims.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No pilgrims found</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">City</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pilgrims.map((pilgrim) => (
                <tr key={pilgrim.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{pilgrim.full_name}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        pilgrim.type_pilgrim === 'Nouveau'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {pilgrim.type_pilgrim}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{pilgrim.tel_1}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{pilgrim.ville}</td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => navigate(`/admin/pilgrims/${pilgrim.id}/edit`)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                      title="Edit"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(pilgrim.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <Button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          variant="secondary"
        >
          Previous
        </Button>
        <span className="text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          variant="secondary"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
