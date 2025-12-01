import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hotelApi } from '../api';
import type { Hotel } from '../types';
import { Button } from '../components/Button';
import { Search } from 'lucide-react';

export const HotelsPage: React.FC = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    setIsLoading(true);
    try {
      const res = await hotelApi.list(1, search);
      setHotels((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load hotels', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      try {
        await hotelApi.delete(id);
        setHotels(hotels.filter(h => h.id !== id));
      } catch (err) {
        console.error('Failed to delete hotel', err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Hotels</h1>
        <Button onClick={() => navigate('/admin/hotels/new')}>Add Hotel</Button>
      </div>

      <div className="flex items-center space-x-2">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search hotels..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyUp={loadHotels}
          className="flex-1 px-4 py-2 border rounded-lg"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid gap-4">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">{hotel.nom}</h3>
                <p className="text-gray-600">{hotel.ville} • {hotel.distance_masjid}km from mosque</p>
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => navigate(`/admin/hotels/${hotel.id}`)}>Edit</Button>
                <Button onClick={() => navigate(`/admin/hotels/${hotel.id}/rooms`)}>Rooms</Button>
                <Button onClick={() => handleDelete(hotel.id)} variant="danger">Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
