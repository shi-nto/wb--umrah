import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { roomApi, hotelApi } from '../api';
import type { Room, Hotel } from '../types';
import { Button } from '../components/Button';

export const HotelRoomsPage: React.FC = () => {
  const navigate = useNavigate();
  const { hotelId } = useParams();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadHotel();
    loadRooms();
  }, [hotelId]);

  const loadHotel = async () => {
    try {
      const res = await hotelApi.get(Number(hotelId));
      setHotel(res as any);
    } catch (err) {
      console.error('Failed to load hotel', err);
    }
  };

  const loadRooms = async () => {
    setIsLoading(true);
    try {
      const res = await roomApi.list(1, Number(hotelId));
      setRooms((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load rooms', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      try {
        await roomApi.delete(id);
        setRooms(rooms.filter(r => r.id !== id));
      } catch (err) {
        console.error('Failed to delete room', err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{hotel?.nom} - Rooms</h1>
          <p className="text-gray-600">{hotel?.ville} • {hotel?.distance_masjid}km from mosque</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={() => navigate(`/admin/hotels/${hotelId}/rooms/new`)}>Add Room</Button>
          <Button variant="secondary" onClick={() => navigate('/admin/hotels')}>Back</Button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid gap-4">
          {rooms.map((room) => (
            <div key={room.id} className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">{room.type}</h3>
                <p className="text-gray-600">{room.capacity} capacity • ${room.price_per_night}/night</p>
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => navigate(`/admin/hotels/${hotelId}/rooms/${room.id}`)}>Edit</Button>
                <Button onClick={() => handleDelete(room.id)} variant="danger">Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
