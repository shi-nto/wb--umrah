import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { reservationApi } from '../api/reservations';
import { pilgrimApi } from '../api/pilgrims';
import { packageApi, relationshipApi, passportInfoApi } from '../api';
import { roomApi } from '../api/index';
import { eventApi } from '../api';
import type { Reservation, Pilgrim, Package as Pack, Hotel, Event, Relationship } from '../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const ReservationFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pilgrims, setPilgrims] = useState<Pilgrim[]>([]);
  const [packages, setPackages] = useState<Pack[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [availableHotels, setAvailableHotels] = useState<Hotel[]>([]);
  const [availableRooms, setAvailableRooms] = useState<any[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [relationshipForm, setRelationshipForm] = useState({ pilgrim_b_id: '', relation_type: '' });
  const [availableTransports, setAvailableTransports] = useState<any[]>([]);
  const [passports, setPassports] = useState<any[]>([]);
  const [editingPassportId, setEditingPassportId] = useState<number | null>(null);
  const [passportForm, setPassportForm] = useState({ numero_passeport: '', date_delivrance: '', date_expiration: '' });

  const [formData, setFormData] = useState<Partial<Reservation & { 
    password?: string;
    hotel_id?: number;
    commentaire?: string;
    tel_1?: string;
    tel_2?: string;
    sexe?: string;
    nom_francais?: string;
    prenom_francais?: string;
    date_naissance?: string;
    ville?: string;
    passport_number?: string;
    programme?: string;
    transport_status?: string;
    relation?: string;
    alerte_type?: string;
    alerte?: string;
    remaining_balance?: number;
    type?: string;
    capacity?: number;
    price_per_night?: number;
    event_id?: number;
  }>>({
    pilgrim_id: undefined,
    package_id: undefined,
    hotel_id: undefined,
    room_id: undefined,
    total_prix: 0,
    montant_paye: 0,
    selectionne: false,
    commentaire: '',
  });

  useEffect(() => {
    loadSelects();
    if (isEdit) loadReservation();
  }, [id]);

  const loadSelects = async () => {
    try {
      const p = await pilgrimApi.list(1);
      setPilgrims(p.data);
    } catch (e) {
      console.error(e);
    }
    try {
      const pk = await packageApi.list(1);
      setPackages(pk.data);
    } catch (e) {
      console.error(e);
    }
    try {
      const ev = await eventApi.list(1);
      setEvents(ev.data);
    } catch (e) {
      console.error(e);
    }
  };

  const loadReservation = async () => {
    setIsLoading(true);
    try {
      const r = await reservationApi.get(Number(id));
      if (!r) {
        setError('Reservation not found');
        setIsLoading(false);
        return;
      }
      // Safely set form data with defaults, including pilgrim details
      const updates: any = {
        pilgrim_id: r.pilgrim_id || undefined,
        package_id: r.package_id || undefined,
        room_id: r.room_id || undefined,
        total_prix: r.total_prix || 0,
        montant_paye: r.montant_paye || 0,
        selectionne: r.selectionne || false,
        // Pilgrim details
        tel_1: r.pilgrim?.tel_1 || '',
        tel_2: r.pilgrim?.tel_2 || '',
        sexe: r.pilgrim?.sexe || 'Homme',
        nom_francais: r.pilgrim?.nom_francais || '',
        prenom_francais: r.pilgrim?.prenom_francais || '',
        date_naissance: r.pilgrim?.date_naissance || '',
        ville: r.pilgrim?.ville || '',
        passport_number: r.pilgrim?.passportInfo?.numero_passeport || '',
        // Room details
        type: r.room?.type || '',
        capacity: r.room?.capacity || '',
        price_per_night: r.room?.price_per_night || '',
        // Hotel from room
        hotel_id: r.room?.hotel_id || undefined,
      };
      setFormData(prev => ({
        ...prev,
        ...updates,
      }));

      // Load relationships and auto-select related pilgrim and relation type if any
      if (r?.pilgrim_id) {
        const rels = await relationshipApi.list(1, r.pilgrim_id);
        setRelationships(rels.data || []);
        if (rels.data && rels.data.length > 0) {
          // Pick the first relationship as default
          setFormData(prev => ({
            ...prev,
            related_pilgrim_id: rels.data[0].pilgrim_b_id,
            relation_type: rels.data[0].relation_type,
          }));
        }
      }
      if (r?.package_id) {
        await handlePackageChange(r.package_id);
      }
      if (r?.room?.hotel_id) {
        await handleHotelChange(r.room?.hotel_id);
        // Load rooms for the hotel and set selected room
        try {
          const rooms = await roomApi.list(1, r.room.hotel_id);
          setAvailableRooms(rooms.data || []);
          setFormData(prev => ({
            ...prev,
            room_id: r.room.id
          }));
        } catch (err) {
          console.error('Failed to load rooms for hotel', err);
        }
      }
      if (r?.pilgrim_id) {
        await handlePilgrimChange(r.pilgrim_id);
      }
    } catch (e) {
      console.error(e);
      setError('Failed to load reservation');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePilgrimChange = async (pilgrimId: number) => {
    try {
      // Load pilgrim details
      const pilgrim = pilgrims.find(p => p.id === pilgrimId);
      if (pilgrim) {
        setFormData((prev) => ({
          ...prev,
          tel_1: pilgrim.tel_1 || '',
          tel_2: pilgrim.tel_2 || '',
          sexe: pilgrim.sexe || 'Homme',
          nom_francais: pilgrim.nom_francais || '',
          prenom_francais: pilgrim.prenom_francais || '',
          date_naissance: pilgrim.date_naissance || '',
          ville: pilgrim.ville || '',
          // Load passport info if available
          passport_number: pilgrim.passportInfo?.numero_passeport || '',
        }));
      }
      
      // Load relationships
      await loadRelationships(pilgrimId);
      // Load passports
      await loadPassports(pilgrimId);
    } catch (err) {
      console.error('Failed to load pilgrim details', err);
    }
  };

  const addRelationship = async () => {
    if (!formData.pilgrim_id || !relationshipForm.pilgrim_b_id || !relationshipForm.relation_type) return;
    try {
      await relationshipApi.create({
        pilgrim_a_id: Number(formData.pilgrim_id),
        pilgrim_b_id: Number(relationshipForm.pilgrim_b_id),
        relation_type: relationshipForm.relation_type,
      });
      await loadRelationships(Number(formData.pilgrim_id));
      setRelationshipForm({ pilgrim_b_id: '', relation_type: '' });
    } catch (e) {
      console.error('Failed to add relationship', e);
    }
  };

  const deleteRelationship = async (relationshipId: number) => {
    try {
      await relationshipApi.delete(relationshipId);
      if (formData.pilgrim_id) {
        await loadRelationships(Number(formData.pilgrim_id));
      }
    } catch (e) {
      console.error('Failed to delete relationship', e);
    }
  };

  const loadRelationships = async (pilgrimId: number) => {
    try {
      const rels = await relationshipApi.list(1, pilgrimId);
      setRelationships(rels.data || []);
    } catch (e) {
      console.error('Failed to load relationships', e);
    }
  };

  const loadPassports = async (pilgrimId: number) => {
    try {
      const result = await passportInfoApi.list(1, pilgrimId);
      const passportList = result.data || [];
      setPassports(passportList);
      setEditingPassportId(null);
      setPassportForm({ numero_passeport: '', date_delivrance: '', date_expiration: '' });
      // Auto-select first passport if available and not already selected
      setFormData((prev) => {
        if (!passportList.length) return { ...prev, passport_number: '' };
        // Only auto-select if not already set or if the current value is not in the new list
        if (!prev.passport_number || !passportList.some((p) => p.numero_passeport === prev.passport_number)) {
          return { ...prev, passport_number: passportList[0].numero_passeport };
        }
        return prev;
      });
    } catch (e) {
      console.error('Failed to load passports', e);
    }
  };

  const addPassportInfo = async () => {
    if (!formData.pilgrim_id || !passportForm.numero_passeport) return;
    try {
      await passportInfoApi.create({
        pilgrim_id: Number(formData.pilgrim_id),
        numero_passeport: passportForm.numero_passeport,
        date_delivrance: passportForm.date_delivrance,
        date_expiration: passportForm.date_expiration,
      });
      await loadPassports(Number(formData.pilgrim_id));
    } catch (e) {
      console.error('Failed to add passport info', e);
    }
  };

  const editPassportInfo = (passport: any) => {
    setEditingPassportId(passport.id);
    setPassportForm({
      numero_passeport: passport.numero_passeport,
      date_delivrance: passport.date_delivrance || '',
      date_expiration: passport.date_expiration || '',
    });
  };

  const updatePassportInfo = async () => {
    if (!editingPassportId || !passportForm.numero_passeport) return;
    try {
      await passportInfoApi.update(editingPassportId, {
        numero_passeport: passportForm.numero_passeport,
        date_delivrance: passportForm.date_delivrance,
        date_expiration: passportForm.date_expiration,
      });
      await loadPassports(Number(formData.pilgrim_id));
    } catch (e) {
      console.error('Failed to update passport info', e);
    }
  };

  const deletePassportInfo = async (passportId: number) => {
    try {
      await passportInfoApi.delete(passportId);
      await loadPassports(Number(formData.pilgrim_id));
    } catch (e) {
      console.error('Failed to delete passport info', e);
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };
      if (name === 'package_id' && value) {
        handlePackageChange(Number(value));
      }
      if (name === 'hotel_id' && value) {
        handleHotelChange(Number(value));
      }
      if (name === 'pilgrim_id' && value) {
        handlePilgrimChange(Number(value));
      }
      return newData;
    });
  };

  const handlePackageChange = async (packageId: number) => {
    try {
      const pkg = await packageApi.show(packageId);
      if (!pkg) return;
      const hotels = pkg.packageHotels?.map((ph: any) => ph.hotel) || [];
      const transports = pkg.packageTransports?.map((pt: any) => pt.transport) || [];
      const firstHotel = hotels.length > 0 ? hotels[0] : null;
      
      setFormData((prev) => ({
        ...prev,
        programme: pkg.programme || '',
        event_id: pkg.event_id,
        hotel_id: firstHotel?.id, // auto-select first hotel
        room_id: undefined, // reset room
        transport_status: transports.length > 0 ? 'Avec transport' : 'Sans transport', // auto-detect transport
      }));
      setAvailableHotels(hotels);
      setAvailableTransports(transports);
      setAvailableRooms([]);
      
      // Load rooms for the first hotel if it exists
      if (firstHotel?.id) {
        await handleHotelChange(firstHotel.id);
      }
    } catch (err) {
      console.error('Failed to load package details', err);
    }
  };

  const handleHotelChange = async (hotelId: number) => {
    try {
      const rooms = await roomApi.list(1, hotelId);
      setAvailableRooms(rooms.data || []);
      setFormData((prev) => ({
        ...prev,
        room_id: undefined, // reset room
      }));
    } catch (err) {
      console.error('Failed to load rooms', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSaving(true);
    try {
      if (isEdit) {
        await reservationApi.update(Number(id), formData as any);
      } else {
        await reservationApi.create(formData as any);
        // Auto-create relationship if related_pilgrim_id and relation_type are set
        if (formData.pilgrim_id && formData.related_pilgrim_id && formData.relation_type) {
          await relationshipApi.create({
            pilgrim_a_id: Number(formData.pilgrim_id),
            pilgrim_b_id: Number(formData.related_pilgrim_id),
            relation_type: formData.relation_type,
          });
        }
      }
      navigate('/admin/reservations');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save reservation');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{isEdit ? 'Edit Reservation' : 'New Reservation'}</h1>
        <div className="space-x-2">
          <Button variant="danger">Delete</Button>
          <Button isLoading={isSaving} onClick={() => {}}>
            Save
          </Button>
        </div>
      </div>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Personal info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Personal</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Type pack</label>
              <select name="package_id" value={formData.package_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select package</option>
                {packages && packages.map((p) => (
                  <option key={p.id} value={p.id}>{p.type_pack}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Pilgrim</label>
              <select name="pilgrim_id" value={formData.pilgrim_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select pilgrim</option>
                {pilgrims && pilgrims.map((p) => (
                  <option key={p.id} value={p.id}>{p.full_name ?? `${p.nom_francais} ${p.prenom_francais}`}</option>
                ))}
              </select>
            </div>

            <Input label="Tel 1" name="tel_1" value={(formData as any).tel_1 ?? ''} onChange={handleChange} />
            <Input label="Tel 2" name="tel_2" value={(formData as any).tel_2 ?? ''} onChange={handleChange} />

            <div>
              <label className="block text-sm font-medium text-gray-700">Sexe</label>
              <select name="sexe" value={(formData as any).sexe ?? 'Homme'} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="Homme">Homme</option>
                <option value="Femme">Femme</option>
              </select>
            </div>

            <Input label="Nom Francais" name="nom_francais" value={(formData as any).nom_francais ?? ''} onChange={handleChange} />
            <Input label="Prenom Francais" name="prenom_francais" value={(formData as any).prenom_francais ?? ''} onChange={handleChange} />

            <Input label="Date de Naissance" name="date_naissance" type="date" value={(formData as any).date_naissance ?? ''} onChange={handleChange} />

            <div className="mt-6 pt-6 border-t">
              {/* Relationships addition removed as requested */}
            </div>

            {/* Passport addition removed from Personal tab as requested */}
          </div>
        </div>

        {/* Middle column: Trip details */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Trip Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">N° Passeport</label>
              <select
                name="passport_number"
                value={(formData as any).passport_number ?? ''}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded"
                disabled={!passports.length}
              >
                <option value="">Select passport</option>
                {passports && passports.map((passport) => (
                  <option key={passport.id} value={passport.numero_passeport}>
                    {passport.numero_passeport} ({passport.date_delivrance} - {passport.date_expiration})
                  </option>
                ))}
              </select>

              {/* Pilgrim Related Select */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">Related Pilgrim</label>
                <select
                  name="related_pilgrim_id"
                  value={(formData as any).related_pilgrim_id ?? ''}
                  onChange={e => {
                    const selectedId = e.target.value;
                    setFormData(prev => {
                      let relationType = '';
                      if (selectedId && relationships && relationships.length > 0) {
                        const rel = relationships.find(r => String(r.pilgrim_b_id) === String(selectedId) && String(r.pilgrim_a_id) === String(formData.pilgrim_id));
                        if (rel) relationType = rel.relation_type;
                      }
                      return {
                        ...prev,
                        related_pilgrim_id: selectedId,
                        relation_type: relationType
                      };
                    });
                  }}
                  className="w-full mt-1 p-2 border rounded"
                >
                  <option value="">Select related pilgrim</option>
                  {pilgrims && pilgrims.map((p) => (
                    <option key={p.id} value={p.id}>{p.full_name ?? `${p.nom_francais} ${p.prenom_francais}`}</option>
                  ))}
                </select>
              </div>
              {/* Relation Type Select */}
              <div className="mt-2">
                <label className="block text-sm font-medium text-gray-700">Relation Type</label>
                <select
                  name="relation_type"
                  value={(formData as any).relation_type ?? ''}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded"
                >
                  <option value="">Select relation type</option>
                  <option value="Père">Père</option>
                  <option value="Mère">Mère</option>
                  <option value="Frère">Frère</option>
                  <option value="Sœur">Sœur</option>
                  <option value="Époux">Époux</option>
                  <option value="Épouse">Épouse</option>
                  <option value="Enfant">Enfant</option>
                  <option value="Ami">Ami</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Ville</label>
              <Input name="ville" value={(formData as any).ville ?? ''} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Événement</label>
              <select name="event_id" value={(formData as any).event_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select event</option>
                {events && events.map((ev) => (
                  <option key={ev.id} value={ev.id}>{ev.name ?? `Event ${ev.id}`}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Programme</label>
              <Input name="programme" value={(formData as any).programme ?? ''} onChange={handleChange} readOnly />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Hôtel</label>
              <select name="hotel_id" value={(formData as any).hotel_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select hotel</option>
                {availableHotels && availableHotels.map((h) => (
                  <option key={h.id} value={h.id}>{h.nom} ({h.ville})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Chambre</label>
              <select name="room_id" value={(formData as any).room_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select room</option>
                {availableRooms && availableRooms.map((r) => (
                  <option key={r.id} value={r.id}>{r.type} - {r.capacity} persons - ${r.price_per_night}/night</option>
                ))}
              </select>
            </div>

          
          </div>
        </div>

        {/* Right column: Payments & Transport */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Payment & Transport</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">T.Prix</label>
              <Input name="total_prix" type="number" value={(formData as any).total_prix ?? 0} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Payé</label>
              <Input name="montant_paye" type="number" value={(formData as any).montant_paye ?? 0} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Reste</label>
              <Input name="remaining_balance" type="number" value={(formData as any).remaining_balance ?? 0} onChange={handleChange} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Statut du transport</label>
              <select name="transport_status" value={(formData as any).transport_status ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">Select</option>
                <option value="Sans transport">Sans transport</option>
                <option value="Avec transport">Avec transport</option>
              </select>
            </div>

            {(formData as any).transport_status === 'Avec transport' && availableTransports && availableTransports.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Associated Transports</label>
                <div className="space-y-2 p-4 border rounded bg-gray-50">
                  {availableTransports.map((t) => (
                    <div key={t.id} className="p-3 border rounded bg-white">
                      <div className="font-medium text-gray-900">{t.type} - {t.provider}</div>
                      <div className="text-sm text-gray-600">{t.depart_city} → {t.arrive_city} | {t.depart_date} | ${t.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">Commentaire</label>
              <textarea name="commentaire" value={(formData as any).commentaire ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded h-24" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Alerte</label>
              <select name="alerte_type" value={(formData as any).alerte_type ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border rounded">
                <option value="">---Type D'alerte---</option>
              </select>
              <textarea name="alerte" value={(formData as any).alerte ?? ''} onChange={handleChange} className="w-full mt-2 p-2 border rounded h-24" />
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <Button type="button" variant="secondary" onClick={() => navigate('/admin/reservations')}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSaving}>
                {isEdit ? 'Update Reservation' : 'Create Reservation'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
