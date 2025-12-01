import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { hotelApi } from '../api';
import type { Hotel } from '../types';
import { Button } from '../components/Button';

export const HotelFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState<Partial<Hotel>>({});
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) loadHotel();
  }, [id, isEdit]);

  const loadHotel = async () => {
    setIsLoading(true);
    try {
      const res = await hotelApi.get(Number(id));
      if (res) {
        setForm(res as any);
      } else {
        setErrorMessage('Hotel not found');
      }
    } catch (err: any) {
      console.error('Failed to load hotel', err);
      setErrorMessage(err?.response?.data?.message ?? 'Failed to load hotel');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      setErrorMessage(null);
      if (isEdit && id) {
        await hotelApi.update(Number(id), form);
      } else {
        await hotelApi.create(form);
      }
      navigate('/admin/hotels');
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
        <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Hotel' : 'Create Hotel'}</h1>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={() => navigate('/admin/hotels')}>Cancel</Button>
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
              <label className="block text-sm font-medium text-gray-700">Hotel Name</label>
              <input
                value={form.nom ?? ''}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input
                value={form.ville ?? ''}
                onChange={(e) => setForm({ ...form, ville: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Distance from Mosque (km)</label>
              <input
                type="number"
                value={form.distance_masjid ?? 0}
                onChange={(e) => setForm({ ...form, distance_masjid: Number(e.target.value) })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                min="0"
                required
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
