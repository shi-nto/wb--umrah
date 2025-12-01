import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { roomApi } from '../api';
import type { Room } from '../types';
import { Button } from '../components/Button';

export const RoomFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { hotelId, roomId } = useParams();
  const isEdit = Boolean(roomId);
  const [form, setForm] = useState<Partial<Room>>({ capacity: 1, price_per_night: 0 });
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && roomId) loadRoom();
  }, [roomId, isEdit]);

  const loadRoom = async () => {
    setIsLoading(true);
    try {
      const res = await roomApi.get(Number(roomId));
      if (res) {
        setForm(res as any);
      } else {
        setErrorMessage('Room not found');
      }
    } catch (err: any) {
      console.error('Failed to load room', err);
      setErrorMessage(err?.response?.data?.message ?? 'Failed to load room');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      setErrorMessage(null);
      if (isEdit && roomId) {
        await roomApi.update(Number(roomId), form);
      } else {
        await roomApi.create({ ...form, hotel_id: Number(hotelId) });
      }
      navigate(`/admin/hotels/${hotelId}/rooms`);
    } catch (err: any) {
      console.error('Save failed', err);
      setErrorMessage(err?.response?.data?.message ?? err.message ?? 'Save failed');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Room' : 'Create Room'}</h1>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={() => navigate(`/admin/hotels/${hotelId}/rooms`)}>Cancel</Button>
          <Button onClick={handleSave} disabled={isSaving || isLoading}>{isSaving ? 'Saving…' : 'Save'}</Button>
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      )}

      {!isLoading && (
        <div className="bg-white rounded-lg p-6 shadow">
        {errorMessage && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{errorMessage}</div>
        )}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Room Type</label>
            <input
              value={form.type ?? ''}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              placeholder="e.g., Single, Double, Suite"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Capacity</label>
            <input
              type="number"
              value={form.capacity ?? 1}
              onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              min="1"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Price per Night ($)</label>
            <input
              type="number"
              value={form.price_per_night ?? 0}
              onChange={(e) => setForm({ ...form, price_per_night: Number(e.target.value) })}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              min="0"
              step="0.01"
              required
            />
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
