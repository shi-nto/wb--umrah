import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { packageApi, eventApi, userApi, hotelApi, transportApi, packageHotelApi, packageTransportApi, packageRoomApi, roomApi } from '../api';
import type { Package as Pack, Event, User, Hotel, Transport, PackageHotel, PackageTransport, PackageRoom } from '../types';
import { Button } from '../components/Button';
import { useAuthStore } from '../store/authStore';

export const PackageFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState<Partial<Pack>>({ type_pack: '', category: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [agents, setAgents] = useState<User[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [transports, setTransports] = useState<Transport[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [packageHotels, setPackageHotels] = useState<Partial<PackageHotel>[]>([]);
  const [packageTransports, setPackageTransports] = useState<Partial<PackageTransport>[]>([]);
  const [packageRooms, setPackageRooms] = useState<Partial<PackageRoom>[]>([]);
  const { user } = useAuthStore();
  const loadPackage = async (pkgId: number) => {
    try {
      const res = await packageApi.show(pkgId);
      setForm({
        type_pack: res.type_pack || '',
        category: res.category || '',
        programme: res.programme || '',
        agent_id: res.agent_id,
        event_id: res.event_id,
      });
      setPackageHotels(res.packageHotels || []);
      setPackageTransports(res.packageTransports || []);
      setPackageRooms(res.packageRooms || []);
    } catch (err: any) {
      console.error('Failed to load package', err);
      setErrorMessage(err?.response?.data?.message ?? err.message ?? 'Failed to load package');
    }
  };

  const loadEvents = async () => {
    try {
      const res = await eventApi.list(1, '');
      // eventApi.list returns a paginated response with `.data` containing items
      setEvents((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load events', err);
    }
  };

  const loadAgents = async () => {
    try {
      const res = await userApi.list(1, '');
      const agentsList = (res as any).data ?? (res as any);
      setAgents(agentsList.filter((u: User) => u.role === 'agent'));
    } catch (err) {
      console.error('Failed to load agents', err);
    }
  };

  const loadHotels = async () => {
    try {
      const res = await hotelApi.list(1, '');
      setHotels((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load hotels', err);
    }
  };

  const loadTransports = async () => {
    try {
      const res = await transportApi.list(1, '');
      setTransports((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load transports', err);
    }
  };

  const loadRooms = async () => {
    try {
      const res = await roomApi.list(1);
      setRooms((res as any).data ?? (res as any));
    } catch (err) {
      console.error('Failed to load rooms', err);
    }
  };

  const addPackageHotel = () => {
    setPackageHotels([...packageHotels, { hotel_id: undefined }]);
  };

  const removePackageHotel = (index: number) => {
    setPackageHotels(packageHotels.filter((_, i) => i !== index));
  };

  const updatePackageHotel = (index: number, field: keyof PackageHotel, value: any) => {
    const updated = [...packageHotels];
    updated[index] = { ...updated[index], [field]: value };
    setPackageHotels(updated);
  };

  const addPackageTransport = () => {
    setPackageTransports([...packageTransports, { transport_id: undefined }]);
  };

  const removePackageTransport = (index: number) => {
    setPackageTransports(packageTransports.filter((_, i) => i !== index));
  };

  const updatePackageTransport = (index: number, field: keyof PackageTransport, value: any) => {
    const updated = [...packageTransports];
    updated[index] = { ...updated[index], [field]: value };
    setPackageTransports(updated);
  };

  const addPackageRoom = () => {
    setPackageRooms([...packageRooms, { room_id: undefined }]);
  };

  const removePackageRoom = (index: number) => {
    setPackageRooms(packageRooms.filter((_, i) => i !== index));
  };

  const updatePackageRoom = (index: number, field: keyof PackageRoom, value: any) => {
    const updated = [...packageRooms];
    updated[index] = { ...updated[index], [field]: value };
    setPackageRooms(updated);
  };

  useEffect(() => {
    if (isEdit && id) loadPackage(Number(id));
    loadEvents();
    loadAgents();
    loadHotels();
    loadTransports();
    loadRooms();
  }, [id]);

  // useEffect(() => {
  //   if (user && user.role === 'agent') {
  //     setForm(prev => ({ ...prev, agent_id: user.id }));
  //   }
  // }, [user]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      setErrorMessage(null);
      let savedPackage;
      if (isEdit && id) {
        // Delete existing associations
        const existingPkg = await packageApi.show(Number(id));
        await Promise.all([
          ...(existingPkg.packageHotels || []).map((ph: any) => packageHotelApi.delete(ph.id)),
          ...(existingPkg.packageTransports || []).map((pt: any) => packageTransportApi.delete(pt.id)),
          ...(existingPkg.packageRooms || []).map((pr: any) => packageRoomApi.delete(pr.id)),
        ]);
        savedPackage = await packageApi.update(Number(id), form);
      } else {
        savedPackage = await packageApi.create(form);
      }

      // Create package hotels
      for (const ph of packageHotels || []) {
        if (ph.hotel_id) {
          await packageHotelApi.create({
            package_id: savedPackage.id,
            hotel_id: ph.hotel_id,
          });
        }
      }

      // Create package transports
      for (const pt of packageTransports || []) {
        if (pt.transport_id) {
          await packageTransportApi.create({
            package_id: savedPackage.id,
            transport_id: pt.transport_id,
          });
        }
      }

      // Create package rooms
      for (const pr of packageRooms || []) {
        if (pr.room_id) {
          await packageRoomApi.create({
            package_id: savedPackage.id,
            room_id: pr.room_id,
          });
        }
      }

      navigate('/admin/packages');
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
        <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Package' : 'Create Package'}</h1>
        <div className="flex space-x-2">
          <Button variant="secondary" onClick={() => navigate('/admin/packages')}>Cancel</Button>
          <Button onClick={handleSave} disabled={isSaving}>{isSaving ? 'Saving…' : 'Save'}</Button>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 shadow">
        {errorMessage && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{errorMessage}</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Type</label>
            <input value={form.type_pack ?? ''} onChange={(e) => setForm({ ...form, type_pack: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input value={form.category ?? ''} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Event</label>
            <select value={form.event_id ?? ''} onChange={(e) => setForm({ ...form, event_id: e.target.value ? Number(e.target.value) : undefined })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm">
              <option value="">-- Select event --</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>{ev.name ?? `Event ${ev.id}`}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Agent</label>
            <select value={form.agent_id ?? ''} onChange={(e) => setForm({ ...form, agent_id: e.target.value ? Number(e.target.value) : undefined })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm">
              <option value="">-- Select agent --</option>
              {agents.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Programme</label>
            <textarea value={form.programme ?? ''} onChange={(e) => setForm({ ...form, programme: e.target.value })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" rows={6} />
          </div>
        </div>

        {/* Hotels Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Hotels</h3>
            <div className="flex space-x-2">
              <Button type="button" onClick={() => navigate('/admin/hotels')} variant="secondary">Manage Hotels</Button>
              <Button type="button" onClick={addPackageHotel} variant="secondary">Add Hotel</Button>
            </div>
          </div>
          {hotels.length === 0 && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded text-blue-700">
              No hotels available. <button onClick={() => navigate('/admin/hotels')} className="font-semibold underline">Create a hotel first</button>
            </div>
          )}
          {packageHotels.map((ph, index) => (
            <div key={index} className="flex items-center space-x-4 mb-4 p-4 border rounded">
              <select value={ph.hotel?.id ?? ph.hotel_id ?? ''} onChange={(e) => updatePackageHotel(index, 'hotel_id', Number(e.target.value))} className="flex-1 border-gray-300 rounded-md shadow-sm">
                <option value="">Select Hotel</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>{h.nom} ({h.ville})</option>
                ))}
              </select>
              <Button type="button" onClick={() => (ph.hotel?.id ?? ph.hotel_id) && navigate(`/admin/hotels/${ph.hotel?.id ?? ph.hotel_id}/rooms`)} variant="secondary" disabled={!ph.hotel_id && !ph.hotel?.id}>View Rooms</Button>
              <Button type="button" onClick={() => removePackageHotel(index)} variant="danger">Remove</Button>
            </div>
          ))}
        </div>

        {/* Rooms Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Rooms</h3>
            <div className="flex space-x-2">
              <Button type="button" onClick={() => navigate('/admin/rooms')} variant="secondary">Manage Rooms</Button>
              <Button type="button" onClick={addPackageRoom} variant="secondary">Add Room</Button>
            </div>
          </div>
          {rooms.length === 0 && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded text-blue-700">
              No rooms available. <button onClick={() => navigate('/admin/rooms')} className="font-semibold underline">Create a room first</button>
            </div>
          )}
          {packageRooms.map((pr, index) => (
            <div key={index} className="flex items-center space-x-4 mb-4 p-4 border rounded">
              <select value={pr.room_id ?? ''} onChange={(e) => updatePackageRoom(index, 'room_id', Number(e.target.value))} className="flex-1 border-gray-300 rounded-md shadow-sm">
                <option value="">Select Room</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>{r.type} - {r.capacity} persons - {r.hotel?.nom ?? 'Hotel'} ({r.hotel?.ville ?? ''})</option>
                ))}
              </select>
              <Button type="button" onClick={() => removePackageRoom(index)} variant="danger">Remove</Button>
            </div>
          ))}
        </div>

        {/* Transports Section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Transports</h3>
            <div className="flex space-x-2">
              <Button type="button" onClick={() => navigate('/admin/transports')} variant="secondary">Manage Transports</Button>
              <Button type="button" onClick={addPackageTransport} variant="secondary">Add Transport</Button>
            </div>
          </div>
          {transports.length === 0 && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded text-blue-700">
              No transports available. <button onClick={() => navigate('/admin/transports')} className="font-semibold underline">Create a transport first</button>
            </div>
          )}
          {packageTransports.map((pt, index) => (
            <div key={index} className="flex items-center justify-between mb-4 p-4 border rounded bg-gray-50">
              <div className="flex-1">
                <div className="font-medium text-gray-900">
                  {pt.transport?.type} - {pt.transport?.provider}
                </div>
                <div className="text-sm text-gray-600">
                  {pt.transport?.depart_city} → {pt.transport?.arrive_city} | {pt.transport?.depart_date} | ${pt.transport?.price}
                </div>
              </div>
              <Button type="button" onClick={() => removePackageTransport(index)} variant="danger">Remove</Button>
            </div>
          ))}
          {packageTransports.length === 0 && transports.length > 0 && (
            <div className="p-4 text-center text-gray-500">
              No transports added to this package yet. Click "Add Transport" to add one.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
