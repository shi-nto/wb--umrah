import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { packageApi } from '../api';
import type { Package as Pack } from '../types';
import { Button } from '../components/Button';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const PackagesPage: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<Pack[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    setIsLoading(true);
    try {
      const response = await packageApi.list(1, search);
      setItems(response.data);
    } catch (err) {
      console.error('Failed to load packages', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this package?')) return;
    try {
      await packageApi.delete(id);
      loadPackages();
    } catch (err) {
      console.error('Failed to delete package', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Packages</h1>
        <Button onClick={() => navigate('/admin/packages/create')} className="flex items-center space-x-2">
          <Plus size={20} />
          <span>Add Package</span>
        </Button>
      </div>

      <div className="bg-white rounded-lg p-4 shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search packages..."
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
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No packages found</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{p.type_pack}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{p.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{p.agent?.name ?? '—'}</td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button onClick={() => navigate(`/admin/packages/${p.id}/edit`)} className="p-2 text-blue-600 hover:bg-blue-50 rounded transition" title="Edit">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-red-600 hover:bg-red-50 rounded transition" title="Delete">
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
