import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventApi } from '../api';
import type { Event } from '../types';
import { Button } from '../components/Button';

export const EventFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState<Partial<Event>>({ code: '', name: '', date: '', location: '', depart_date: '', return_date: '', depart_city: '', destinations: '' });
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) loadEvent(Number(id));
  }, [id, isEdit]);

  const loadEvent = async (eventId: number) => {
    setIsLoading(true);
    try {
      const res = await eventApi.get(eventId);
      if (res) {
        setForm(res);
      } else {
        setErrorMessage('Event not found');
      }
    } catch (err: any) {
      console.error('Failed to load event', err);
      setErrorMessage(err?.response?.data?.message ?? err.message ?? 'Failed to load event');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      setErrorMessage(null);
      if (isEdit && id) {
        await eventApi.update(Number(id), form);
      } else {
        await eventApi.create(form);
      }
      navigate('/admin/events');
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
        <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Event' : 'Create Event'}</h1>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={() => navigate('/admin/events')}>Cancel</Button>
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
              <label className="block text-sm font-medium text-gray-700">Code</label>
              <input value={form.code ?? ''} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input value={form.name ?? ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" value={form.date ?? ''} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input value={form.location ?? ''} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Depart Date</label>
              <input type="date" value={form.depart_date ?? ''} onChange={(e) => setForm({ ...form, depart_date: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Return Date</label>
              <input type="date" value={form.return_date ?? ''} onChange={(e) => setForm({ ...form, return_date: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Depart City</label>
              <input value={form.depart_city ?? ''} onChange={(e) => setForm({ ...form, depart_city: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Destinations</label>
              <input value={form.destinations ?? ''} onChange={(e) => setForm({ ...form, destinations: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" rows={4} />
          </div>
        </div>
      )}
    </div>
  );
};