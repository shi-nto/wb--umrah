import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { transportApi } from '../api';
import type { Transport } from '../types';
import { Button } from '../components/Button';

export const TransportFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState<Partial<Transport>>({
    type: '',
    provider: '',
    depart_city: '',
    arrive_city: '',
    depart_date: '',
    arrive_date: '',
    status: 'Available',
    reference: '',
    price: 0,
  });
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) loadTransport();
  }, [id, isEdit]);

  const loadTransport = async () => {
    setIsLoading(true);
    try {
      const res = await transportApi.get(Number(id));
      if (res) {
        // Format date fields for HTML datetime-local inputs
        const formattedData = {
          ...res,
          depart_date: res.depart_date ? res.depart_date.slice(0, 16) : '', // Remove timezone and seconds
          arrive_date: res.arrive_date ? res.arrive_date.slice(0, 16) : '', // Remove timezone and seconds
        };
        setForm(formattedData as any);
      } else {
        setErrorMessage('Transport not found');
      }
    } catch (err: any) {
      console.error('Failed to load transport', err);
      setErrorMessage(err?.response?.data?.message ?? 'Failed to load transport');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      setErrorMessage(null);
      if (isEdit && id) {
        await transportApi.update(Number(id), form);
      } else {
        await transportApi.create(form);
      }
      navigate('/admin/transports');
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
        <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Transport' : 'Create Transport'}</h1>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={() => navigate('/admin/transports')}>Cancel</Button>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Type</label>
              <input
                value={form.type ?? ''}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                placeholder="e.g., Flight, Bus, Train"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Provider</label>
              <input
                value={form.provider ?? ''}
                onChange={(e) => setForm({ ...form, provider: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Depart City</label>
              <input
                value={form.depart_city ?? ''}
                onChange={(e) => setForm({ ...form, depart_city: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Arrive City</label>
              <input
                value={form.arrive_city ?? ''}
                onChange={(e) => setForm({ ...form, arrive_city: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Departure Date</label>
              <input
                type="datetime-local"
                value={form.depart_date ?? ''}
                onChange={(e) => setForm({ ...form, depart_date: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Arrival Date</label>
              <input
                type="datetime-local"
                value={form.arrive_date ?? ''}
                onChange={(e) => setForm({ ...form, arrive_date: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select
                value={form.status ?? 'Available'}
                onChange={(e) => setForm({ ...form, status: e.target.value as 'Available' | 'Booked' | 'Cancelled' })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              >
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Reference</label>
              <input
                value={form.reference ?? ''}
                onChange={(e) => setForm({ ...form, reference: e.target.value })}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Price ($)</label>
              <input
                type="number"
                value={form.price ?? 0}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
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
