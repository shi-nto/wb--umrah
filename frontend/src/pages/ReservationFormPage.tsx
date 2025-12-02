import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { reservationApi } from '../api/reservations';
import { pilgrimApi } from '../api/pilgrims';
import { packageApi, relationshipApi, passportInfoApi, agentApi, eventApi, hotelApi, transportApi, packageTransportApi, packageHotelApi, alertApi } from '../api';
import { apiClient } from '../api/client';
import { authApi } from '../api/auth';
import { roomApi } from '../api/index';
import type { Reservation, Pilgrim, Package as Pack, Hotel, Event, Relationship, Agent, User } from '../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Plus, Save, Trash2 } from 'lucide-react';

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
  const [showPackModal, setShowPackModal] = useState(false);
  const [packType, setPackType] = useState('');
  const [packCategory, setPackCategory] = useState('');
  const [packProgramme, setPackProgramme] = useState('');
  const [packAgentId, setPackAgentId] = useState<number | null>(null);
  const [packEventId, setPackEventId] = useState<number | null>(null);
  const [packError, setPackError] = useState<string | null>(null);
  const [isPackLoading, setIsPackLoading] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [eventCode, setEventCode] = useState('');
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventDepartDate, setEventDepartDate] = useState('');
  const [eventReturnDate, setEventReturnDate] = useState('');
  const [eventDepartCity, setEventDepartCity] = useState('');
  const [eventDestinations, setEventDestinations] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventError, setEventError] = useState<string | null>(null);
  const [isEventLoading, setIsEventLoading] = useState(false);

  const [showPilgrimModal, setShowPilgrimModal] = useState(false);
  const [pilgrimType, setPilgrimType] = useState<'Nouveau' | 'Expérimenté'>('Nouveau');
  const [pilgrimSexe, setPilgrimSexe] = useState<'Homme' | 'Femme'>('Homme');
  const [pilgrimNomFrancais, setPilgrimNomFrancais] = useState('');
  const [pilgrimPrenomFrancais, setPilgrimPrenomFrancais] = useState('');
  const [pilgrimNomArabe, setPilgrimNomArabe] = useState('');
  const [pilgrimPrenomArabe, setPilgrimPrenomArabe] = useState('');
  const [pilgrimDateNaissance, setPilgrimDateNaissance] = useState('');
  const [pilgrimVille, setPilgrimVille] = useState('');
  const [pilgrimTel1, setPilgrimTel1] = useState('');
  const [pilgrimTel2, setPilgrimTel2] = useState('');
  const [pilgrimTypeDiabete, setPilgrimTypeDiabete] = useState('');
  const [pilgrimCommentaire, setPilgrimCommentaire] = useState('');
  const [pilgrimError, setPilgrimError] = useState<string | null>(null);
  const [isPilgrimLoading, setIsPilgrimLoading] = useState(false);

  const [showPassportModal, setShowPassportModal] = useState(false);
  const [passportNumero, setPassportNumero] = useState('');
  const [passportDateDelivrance, setPassportDateDelivrance] = useState('');
  const [passportDateExpiration, setPassportDateExpiration] = useState('');
  const [passportError, setPassportError] = useState<string | null>(null);
  const [isPassportLoading, setIsPassportLoading] = useState(false);

  const [showHotelModal, setShowHotelModal] = useState(false);
  const [hotelNom, setHotelNom] = useState('');
  const [hotelVille, setHotelVille] = useState('');
  const [hotelDistanceMasjid, setHotelDistanceMasjid] = useState<number>(0);
  const [hotelError, setHotelError] = useState<string | null>(null);
  const [isHotelLoading, setIsHotelLoading] = useState(false);

  const [showTransportModal, setShowTransportModal] = useState(false);
  const [transportType, setTransportType] = useState('');
  const [transportProvider, setTransportProvider] = useState('');
  const [transportDepartCity, setTransportDepartCity] = useState('');
  const [transportArriveCity, setTransportArriveCity] = useState('');
  const [transportDepartDate, setTransportDepartDate] = useState('');
  const [transportArriveDate, setTransportArriveDate] = useState('');
  const [transportStatus, setTransportStatus] = useState('Available');
  const [transportReference, setTransportReference] = useState('');
  const [transportPrice, setTransportPrice] = useState<number>(0);
  const [transportError, setTransportError] = useState<string | null>(null);
  const [isTransportLoading, setIsTransportLoading] = useState(false);

  const [selectedTransport, setSelectedTransport] = useState<number | null>(null);
  const [associatedTransports, setAssociatedTransports] = useState<any[]>([]);

  // Hotel selection state
  const [associatedHotels, setAssociatedHotels] = useState<number[]>([]);
  const [roomsByHotel, setRoomsByHotel] = useState<{ [hotelId: number]: any[] }>({});

  // Alert management state
  const [pilgrimAlerts, setPilgrimAlerts] = useState<any[]>([]);
  const [alertFormData, setAlertFormData] = useState({ type: '', message: '' });
  const [showAlertForm, setShowAlertForm] = useState(false);
  const [pilgrimSearchTerm, setPilgrimSearchTerm] = useState('');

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
    try {
      const ag = await agentApi.list(1);
      setAgents(ag.data);
    } catch (e) {
      console.error(e);
    }
    try {
      const h = await hotelApi.list(1);
      setAvailableHotels(h.data);
    } catch (e) {
      console.error(e);
    }
    try {
      const t = await transportApi.list(1);
      setAvailableTransports(t.data);
    } catch (e) {
      console.error(e);
    }
    try {
      const user = await authApi.getProfile();
      const userData = user?.data ?? user;
      setCurrentUser(userData);
      // If user is an agent, use their ID as agent, otherwise don't auto-set
      if (userData && userData.role === 'agent') {
        setPackAgentId(userData.id);
      }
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
        agent_id: r.package?.agent_id || undefined,
        room_id: r.room_id || undefined,
        total_prix: r.total_prix || 0,
        montant_paye: r.montant_paye || 0,
        remaining_balance: (r as any).remaining_balance ?? (Number(r.total_prix || 0) - Number(r.montant_paye || 0)),
        selectionne: r.selectionne || false,
        transport_status: (r as any).transport_status || '', // Add transport status
        commentaire: (r as any).commentaire || '',
        // Pilgrim details
        tel_1: r.pilgrim?.tel_1 || '',
        tel_2: r.pilgrim?.tel_2 || '',
        sexe: r.pilgrim?.sexe || 'Homme',
        nom_francais: r.pilgrim?.nom_francais || '',
        prenom_francais: r.pilgrim?.prenom_francais || '',
        nom_arabe: r.pilgrim?.nom_arabe || '',
        prenom_arabe: r.pilgrim?.prenom_arabe || '',
        date_naissance: r.pilgrim?.date_naissance || '',
        ville: r.pilgrim?.ville || '',
        passport_number: r.pilgrim?.passportInfo?.numero_passeport || '',
        passport_date_delivrance: r.pilgrim?.passportInfo?.date_delivrance || '',
        passport_date_expiration: r.pilgrim?.passportInfo?.date_expiration || '',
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
      if (r?.pilgrim) {
        setPilgrimSearchTerm(getPilgrimDisplayName(r.pilgrim));
      }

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
        // handlePackageChange will set associatedHotels from the package
      }
      if (r?.room?.hotel_id) {
        await handleHotelChange(r.room?.hotel_id);
        // Load rooms for the hotel and set selected room
        try {
          const rooms = await roomApi.list(1, r.room.hotel_id);
          setAvailableRooms(rooms.data || []);
          setFormData(prev => ({
            ...prev,
            room_id: r.room?.id,
            hotel_id: r.room?.hotel_id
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

  const fetchPassportList = async (pilgrimId: number) => {
    try {
      const result = await passportInfoApi.list(1, pilgrimId);
      return result.data || [];
    } catch (e) {
      console.error('Failed to fetch passport list', e);
      return [];
    }
  };

  const loadPassports = async (pilgrimId: number) => {
    try {
      const passportList = await fetchPassportList(pilgrimId);
      setPassports(passportList);
      setEditingPassportId(null);
      setPassportForm({ numero_passeport: '', date_delivrance: '', date_expiration: '' });
      // Auto-select first passport if available and not already selected
      setFormData((prev) => {
        if (!passportList.length) return { ...prev, passport_number: '' };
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
      // normalize numeric fields
      const numericNames = ['total_prix', 'montant_paye', 'remaining_balance'];
      const newData: any = { ...prev, [name]: value };
      if (numericNames.includes(name)) {
        // store numbers for numeric fields
        newData[name] = value === '' ? '' : Number(value);
      }

      // If the user changed total_prix or montant_paye, recompute remaining_balance
      if (name === 'total_prix' || name === 'montant_paye') {
        const total = Number(name === 'total_prix' ? (value === '' ? 0 : value) : newData.total_prix || 0);
        const paid = Number(name === 'montant_paye' ? (value === '' ? 0 : value) : newData.montant_paye || 0);
        newData.remaining_balance = total - paid;
      }

      // When passport_number changes, update the passport dates
      if (name === 'passport_number') {
        const selectedPassport = passports.find(p => p.numero_passeport === value);
        if (selectedPassport) {
          newData.passport_date_delivrance = selectedPassport.date_delivrance || '';
          newData.passport_date_expiration = selectedPassport.date_expiration || '';
        } else {
          newData.passport_date_delivrance = '';
          newData.passport_date_expiration = '';
        }
      }

      const newDataFinal = newData;
      if (name === 'package_id' && value) {
        handlePackageChange(Number(value));
      }
      if (name === 'hotel_id' && value) {
        handleHotelChange(Number(value));
      }
      if (name === 'pilgrim_id' && value) {
        handlePilgrimChange(Number(value));
      }
      return newDataFinal;
    });
  };

  const handlePackageChange = async (packageId: number) => {
    try {
      const raw: any = await packageApi.show(packageId);
      console.log('handlePackageChange raw response:', raw);
      const pkg: any = raw?.data ?? raw;
      if (!pkg) return;

      // packageHotels / package_hotels may exist depending on API shape
      const phList: any[] = pkg.packageHotels || pkg.package_hotels || [];
      const ptList: any[] = pkg.packageTransports || pkg.package_transports || [];

      // normalize hotels array: some entries may be { hotel } or direct hotel objects
      let hotels: any[] = phList.map((ph: any) => ph?.hotel ?? ph).filter(Boolean);
      const transports = ptList.map((pt: any) => pt?.transport ?? pt).filter(Boolean);

      // If hotels couldn't be derived from packageHotels entries, try fetching by hotel_id
      if (hotels.length === 0 && phList.length > 0) {
        const hotelIds = phList.map((ph: any) => ph?.hotel_id).filter(Boolean);
        const fetched: any[] = [];
        for (const hid of hotelIds) {
          try {
            const h = await hotelApi.get(hid);
            if (h) fetched.push(h);
          } catch (e) {
            console.warn('Failed to fetch hotel', hid, e);
          }
        }
        hotels = fetched;
      }

      // Extract actual hotel IDs from packageHotels (in case hotels array has PackageHotel objects)
      const hotelIds = phList.map((ph: any) => ph?.hotel?.id ?? ph?.hotel_id).filter(Boolean);

      const firstHotel = hotels.length > 0 ? hotels[0] : null;
      const fallbackRoom = (pkg.packageRooms || pkg.package_rooms || [])[0];
      const resolvedEventId = pkg.event_id ?? (pkg.event?.id ?? undefined);
      const resolvedProgramme = pkg.programme ?? '';
      const fallbackHotelId = pkg.hotel_id
        ?? firstHotel?.id
        ?? phList[0]?.hotel_id
        ?? phList[0]?.hotel?.id
        ?? fallbackRoom?.room?.hotel_id
        ?? fallbackRoom?.room?.hotel?.id
        ?? pkg.packageHotels?.[0]?.hotel_id
        ?? pkg.package_hotels?.[0]?.hotel_id
        ?? pkg.packageHotels?.[0]?.hotel?.id
        ?? pkg.package_hotels?.[0]?.hotel?.id;

      console.log('Resolved package:', { pkg, hotels, transports, hotelIds, fallbackHotelId });

      setFormData((prev) => ({
        ...prev,
        programme: resolvedProgramme,
        event_id: resolvedEventId,
        hotel_id: fallbackHotelId,
        room_id: undefined, // reset room
        transport_status: transports.length > 0 ? 'Avec transport' : 'Sans transport',
      }));

      if (fallbackHotelId && !hotels.some((h) => h.id === fallbackHotelId)) {
        try {
          const fetchedHotel = await hotelApi.get(fallbackHotelId);
          if (fetchedHotel) {
            hotels = [...hotels, fetchedHotel];
          }
        } catch (fetchErr) {
          console.warn('Failed to fetch fallback hotel', fetchErr);
        }
      }

      setAvailableHotels(hotels);
      // Initialize associated hotels with hotel IDs from packageHotels
      setAssociatedHotels(hotelIds);
      // Load rooms for all associated hotels
      for (const hid of hotelIds) {
        await loadRoomsForHotel(hid);
      }
      setAvailableTransports(transports);
      // Deduplicate transports by transport_id to avoid duplicate key warnings
      const uniqueTransports = (() => {
        const seen = new Set<number>();
        return (transports || []).filter((t: any) => {
          const tid = t.id;
          if (seen.has(tid)) return false;
          seen.add(tid);
          return true;
        });
      })();
      setAssociatedTransports(uniqueTransports);
      setAvailableRooms([]);

      if (fallbackHotelId) {
        await handleHotelChange(fallbackHotelId);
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
        hotel_id: hotelId,
        room_id: undefined, // reset room
      }));
    } catch (err) {
      console.error('Failed to load rooms', err);
    }
  };

  const loadRoomsForHotel = async (hotelId: number) => {
    try {
      const rooms = await roomApi.list(1, hotelId);
      setRoomsByHotel((prev) => ({
        ...prev,
        [hotelId]: rooms.data || [],
      }));
    } catch (err) {
      console.error('Failed to load rooms for hotel', hotelId, err);
    }
  };

  const handlePilgrimChange = async (pilgrimId: number) => {
    try {
      // Load pilgrim details
      const pilgrim = pilgrims.find(p => p.id === pilgrimId);
      if (pilgrim) {
        setFormData((prev) => ({
          ...prev,
          pilgrim_id: pilgrimId,
          tel_1: pilgrim.tel_1 || '',
          tel_2: pilgrim.tel_2 || '',
          sexe: pilgrim.sexe || 'Homme',
          nom_francais: pilgrim.nom_francais || '',
          prenom_francais: pilgrim.prenom_francais || '',
          nom_arabe: pilgrim.nom_arabe || '',
          prenom_arabe: pilgrim.prenom_arabe || '',
          date_naissance: pilgrim.date_naissance || '',
          ville: pilgrim.ville || '',
        }));
        setPilgrimSearchTerm(getPilgrimDisplayName(pilgrim));
      }
      
      // Load passports for this pilgrim
      if (pilgrimId) {
        const passportList = await passportInfoApi.list(1, pilgrimId);
        const passports = passportList.data || [];
        setPassports(passports);
        // Auto-select first passport if available
        if (passports.length > 0) {
          setFormData((prev) => ({
            ...prev,
            passport_number: passports[0].numero_passeport,
            passport_date_delivrance: passports[0].date_delivrance || '',
            passport_date_expiration: passports[0].date_expiration || '',
          }));
        }
      }

      // Load relationships for this pilgrim
      const relsList = await relationshipApi.list(1, pilgrimId);
      setRelationships(relsList.data || []);

      // Load alerts for this pilgrim
      const alertsList = await alertApi.list(1, pilgrimId);
      setPilgrimAlerts((alertsList as any).data || []);
    } catch (err) {
      console.error('Failed to load pilgrim details', err);
    }
  };

  const getPilgrimDisplayName = (pilgrim: Pilgrim) => {
    const display = pilgrim.full_name || `${pilgrim.nom_francais || ''} ${pilgrim.prenom_francais || ''}`;
    return display.trim();
  };

  const findPilgrimByDisplayName = (value: string) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return undefined;
    return pilgrims.find((p) => getPilgrimDisplayName(p).toLowerCase() === normalized);
  };

  const handlePilgrimInputChange = (value: string) => {
    setPilgrimSearchTerm(value);
    const match = findPilgrimByDisplayName(value);
    if (match) {
      void handlePilgrimChange(match.id);
    } else {
      const trimmed = value.trim();
      const [prenom, ...rest] = trimmed.split(/\s+/);
      const nom = rest.join(' ');
      setFormData((prev) => ({
        ...prev,
        pilgrim_id: undefined,
        prenom_francais: prenom || '',
        nom_francais: nom || '',
        nom_arabe: '',
        prenom_arabe: '',
        tel_1: '',
        tel_2: '',
        date_naissance: '',
        ville: '',
        passport_number: '',
        passport_date_delivrance: '',
        passport_date_expiration: '',
      }));
      setPilgrimAlerts([]);
      setPassports([]);
      setRelationships([]);
    }
  };

  const ensurePilgrimExists = async () => {
    if ((formData as any).pilgrim_id) return formData;
    const trimmedSearch = pilgrimSearchTerm.trim();
    if (trimmedSearch) {
      const match = findPilgrimByDisplayName(trimmedSearch);
      if (match) {
        await handlePilgrimChange(match.id);
        return { ...formData, pilgrim_id: match.id };
      }
    }

    const nom = ((formData as any).nom_francais ?? '').trim();
    const prenom = ((formData as any).prenom_francais ?? '').trim();
    if (!nom || !prenom) {
      setError('Please enter both the pilgrim first and last name.');
      throw new Error('Missing pilgrim name to create new record');
    }

    const newPilgrim = await pilgrimApi.create({
      type_pilgrim: (formData as any).type_pilgrim ?? 'Nouveau',
      sexe: (formData as any).sexe ?? 'Homme',
      nom_francais: nom,
      prenom_francais: prenom,
      nom_arabe: (formData as any).nom_arabe ?? '',
      prenom_arabe: (formData as any).prenom_arabe ?? '',
      date_naissance: (formData as any).date_naissance ?? '',
      ville: (formData as any).ville ?? '',
      tel_1: (formData as any).tel_1 ?? '',
      tel_2: (formData as any).tel_2 ?? '',
      type_diabete: (formData as any).type_diabete ?? '',
      commentaire: (formData as any).commentaire ?? '',
    });

    const newState = { ...formData, pilgrim_id: newPilgrim.id };
    setPilgrims((prev) => [...prev, newPilgrim]);
    setFormData(newState);
    setPilgrimSearchTerm(getPilgrimDisplayName(newPilgrim));
    return newState;
  };

  const ensurePassportRecord = async (currentData?: typeof formData) => {
    const effectiveData: any = currentData ?? formData;
    if (!effectiveData.pilgrim_id) return;
    const passportNumber = ((effectiveData).passport_number ?? '').trim();
    const dateDelivrance = ((effectiveData).passport_date_delivrance ?? '').trim();
    const dateExpiration = ((effectiveData).passport_date_expiration ?? '').trim();
    if (!passportNumber || !dateDelivrance || !dateExpiration) {
      return;
    }

    const passportList = await fetchPassportList(Number(effectiveData.pilgrim_id));
    if (passportList.some((passport) => passport.numero_passeport === passportNumber)) {
      return;
    }

    try {
      await passportInfoApi.create({
        pilgrim_id: Number(effectiveData.pilgrim_id),
        numero_passeport: passportNumber,
        date_delivrance: dateDelivrance,
        date_expiration: dateExpiration,
      });
      await loadPassports(Number(formData.pilgrim_id));
    } catch (err) {
      console.error('Failed to create passport record before reservation save', err);
    }
  };

  // Check if a pack with the given type exists
  const doesPackExist = (type: string) => {
    return packages.some((p) => p.type_pack.toLowerCase() === type.toLowerCase());
  };

  const handleOpenPackModal = () => {
    setPackType('');
    setPackCategory('');
    setPackProgramme('');
    setPackEventId(null);
    setPackError(null);
    setShowPackModal(true);
  };

  const handleCreatePack = async (e: React.FormEvent) => {
    e.preventDefault();
    setPackError(null);
    if (!packType || !packCategory || !packProgramme || !packAgentId || !packEventId) {
      setPackError('All fields are required.');
      return;
    }
    if (doesPackExist(packType)) {
      setPackError('A pack with this type already exists.');
      return;
    }
    setIsPackLoading(true);
    try {
      const newPack = await packageApi.create({ 
        type_pack: packType, 
        category: packCategory, 
        programme: packProgramme,
        agent_id: packAgentId,
        event_id: packEventId
      });
      setShowPackModal(false);
      // Refresh packages
      const pk = await packageApi.list(1);
      setPackages(pk.data);
      // Auto-select the new pack
      setFormData(prev => ({ ...prev, package_id: newPack.id }));
      // Trigger package change
      handlePackageChange(newPack.id);
    } catch (error) {
      setPackError('Failed to create pack.');
    } finally {
      setIsPackLoading(false);
    }
  };

  // Check if an event with the given code exists
  const doesEventExist = (code: string) => {
    return events.some((e) => e.code.toLowerCase() === code.toLowerCase());
  };

  const handleOpenEventModal = () => {
    setEventCode('');
    setEventName('');
    setEventDate('');
    setEventDepartDate('');
    setEventReturnDate('');
    setEventDepartCity('');
    setEventDestinations('');
    setEventDescription('');
    setEventError(null);
    setShowEventModal(true);
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setEventError(null);
    if (!eventCode || !eventName || !eventDate || !eventDepartDate || !eventReturnDate || !eventDepartCity) {
      setEventError('Required fields are missing.');
      return;
    }
    if (doesEventExist(eventCode)) {
      setEventError('An event with this code already exists.');
      return;
    }
    setIsEventLoading(true);
    try {
      const newEvent = await eventApi.create({ 
        code: eventCode, 
        name: eventName,
        date: eventDate,
        depart_date: eventDepartDate,
        return_date: eventReturnDate,
        depart_city: eventDepartCity,
        destinations: eventDestinations,
        description: eventDescription
      });
      setShowEventModal(false);
      // Refresh events
      const ev = await eventApi.list(1);
      setEvents(ev.data);
      // Auto-select the new event
      setPackEventId(newEvent.id);
    } catch (error) {
      setEventError('Failed to create event.');
    } finally {
      setIsEventLoading(false);
    }
  };

  const handleOpenPilgrimModal = () => {
    setPilgrimType('Nouveau');
    setPilgrimSexe('Homme');
    setPilgrimNomFrancais('');
    setPilgrimPrenomFrancais('');
    setPilgrimNomArabe('');
    setPilgrimPrenomArabe('');
    setPilgrimDateNaissance('');
    setPilgrimVille('');
    setPilgrimTel1('');
    setPilgrimTel2('');
    setPilgrimTypeDiabete('');
    setPilgrimCommentaire('');
    setPilgrimError(null);
    setShowPilgrimModal(true);
  };

  const handleCreatePilgrim = async (e: React.FormEvent) => {
    e.preventDefault();
    setPilgrimError(null);
    if (!pilgrimType || !pilgrimSexe || !pilgrimNomFrancais || !pilgrimPrenomFrancais || !pilgrimDateNaissance || !pilgrimVille || !pilgrimTel1) {
      setPilgrimError('Required fields are missing.');
      return;
    }
    setIsPilgrimLoading(true);
    try {
      // Delete the previously selected pilgrim if one exists
      if (formData.pilgrim_id) {
        try {
          await pilgrimApi.delete(formData.pilgrim_id);
        } catch (deleteError) {
          console.warn('Failed to delete previous pilgrim:', deleteError);
          // Continue with creation even if deletion fails
        }
      }

      const newPilgrim = await pilgrimApi.create({
        type_pilgrim: pilgrimType,
        sexe: pilgrimSexe,
        nom_francais: pilgrimNomFrancais,
        prenom_francais: pilgrimPrenomFrancais,
        nom_arabe: pilgrimNomArabe,
        prenom_arabe: pilgrimPrenomArabe,
        date_naissance: pilgrimDateNaissance,
        ville: pilgrimVille,
        tel_1: pilgrimTel1,
        tel_2: pilgrimTel2,
        type_diabete: pilgrimTypeDiabete,
        commentaire: pilgrimCommentaire
      });
      setShowPilgrimModal(false);
      // Refresh pilgrims
      const p = await pilgrimApi.list(1);
      setPilgrims(p.data);
      // Auto-select the new pilgrim
      setFormData(prev => ({
        ...prev,
        pilgrim_id: newPilgrim.id
      }));
    } catch (error) {
      setPilgrimError('Failed to create pilgrim.');
    } finally {
      setIsPilgrimLoading(false);
    }
  };

  const handleOpenPassportModal = () => {
    setPassportNumero('');
    setPassportDateDelivrance('');
    setPassportDateExpiration('');
    setPassportError(null);
    setShowPassportModal(true);
  };

  const handleCreatePassport = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassportError(null);
    if (!passportNumero || !passportDateDelivrance || !passportDateExpiration || !formData.pilgrim_id) {
      setPassportError('All fields are required and a pilgrim must be selected.');
      return;
    }
    setIsPassportLoading(true);
    try {
      const newPassport = await passportInfoApi.create({
        pilgrim_id: Number(formData.pilgrim_id),
        numero_passeport: passportNumero,
        date_delivrance: passportDateDelivrance,
        date_expiration: passportDateExpiration
      });
      setShowPassportModal(false);
      // Refresh passports
      if (formData.pilgrim_id) {
        const p = await passportInfoApi.list(1, formData.pilgrim_id);
        setPassports(p.data || []);
        // Auto-select the new passport
        setFormData(prev => ({
          ...prev,
          passport_number: newPassport.numero_passeport
        }));
      }
    } catch (error) {
      setPassportError('Failed to create passport.');
    } finally {
      setIsPassportLoading(false);
    }
  };

  const handleOpenHotelModal = () => {
    setHotelNom('');
    setHotelVille('');
    setHotelDistanceMasjid(0);
    setHotelError(null);
    setShowHotelModal(true);
  };

  const handleCreateHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    setHotelError(null);
    if (!hotelNom || !hotelVille) {
      setHotelError('Hotel name and city are required.');
      return;
    }
    setIsHotelLoading(true);
    try {
      const newHotel = await hotelApi.create({
        nom: hotelNom,
        ville: hotelVille,
        distance_masjid: hotelDistanceMasjid || 0
      });
      setShowHotelModal(false);
      // Refresh hotels
      const h = await hotelApi.list(1);
      setAvailableHotels(h.data || []);
      // Auto-select the new hotel
      if (newHotel?.id) {
        setFormData(prev => ({
          ...prev,
          hotel_id: newHotel.id
        }));
      }
    } catch (error) {
      setHotelError('Failed to create hotel.');
    } finally {
      setIsHotelLoading(false);
    }
  };

  const handleOpenTransportModal = () => {
    setTransportType('');
    setTransportProvider('');
    setTransportDepartCity('');
    setTransportArriveCity('');
    setTransportDepartDate('');
    setTransportArriveDate('');
    setTransportStatus('Available');
    setTransportReference('');
    setTransportPrice(0);
    setTransportError(null);
    setShowTransportModal(true);
  };

  const handleCreateTransport = async (e: React.FormEvent) => {
    e.preventDefault();
    setTransportError(null);
    if (!transportType || !transportProvider || !transportDepartCity || !transportArriveCity) {
      setTransportError('Transport type, provider, and cities are required.');
      return;
    }
    setIsTransportLoading(true);
    try {
      const newTransport = await transportApi.create({
        type: transportType,
        provider: transportProvider,
        depart_city: transportDepartCity,
        arrive_city: transportArriveCity,
        depart_date: transportDepartDate,
        arrive_date: transportArriveDate,
        status: transportStatus,
        reference: transportReference,
        price: transportPrice
      });
      setShowTransportModal(false);
      // Refresh transports
      const t = await transportApi.list(1);
      setAvailableTransports(t.data || []);
      // Associate transport to package if package is selected
      if (formData.package_id && newTransport?.id) {
        await (window as any).packageTransportApi?.create({
          package_id: formData.package_id,
          transport_id: newTransport.id,
          direction: 'Outbound',
          segment_order: 1
        });
      }
    } catch (error) {
      setTransportError('Failed to create transport.');
    } finally {
      setIsTransportLoading(false);
    }
  };

  const handleAddTransportToPackage = async () => {
    if (!selectedTransport || !formData.package_id) {
      alert('Please select both a transport and ensure a package is selected.');
      return;
    }
    try {
      const newAssociation = {
        package_id: formData.package_id,
        transport_id: selectedTransport,
        direction: 'Outbound',
        segment_order: associatedTransports.length + 1
      };
      // Add to local state first
      const selectedT = availableTransports.find(t => t.id === selectedTransport);
      if (selectedT) {
        setAssociatedTransports(prev => [...prev, selectedT]);
      }
      setSelectedTransport(null);
    } catch (error) {
      alert('Failed to add transport to package.');
    }
  };

  const handleRemoveTransportFromPackage = (transportId: number) => {
    console.log('Removing transport with ID:', transportId);
    console.log('Current associated transports before removal:', associatedTransports);
    setAssociatedTransports(prev => {
      const updated = prev.filter(t => t.id !== transportId);
      console.log('Associated transports after removal:', updated);
      return updated;
    });
  };

  const handleAddAlert = async () => {
    if (!alertFormData.type || !alertFormData.message.trim()) {
      setError('Please fill in alert type and message');
      return;
    }

    if (!formData.pilgrim_id) {
      setError('Please select a pilgrim first');
      return;
    }

    try {
      const newAlert = await alertApi.create({
        pilgrim_id: Number(formData.pilgrim_id),
        type: alertFormData.type,
        message: alertFormData.message.trim(),
      });

      setPilgrimAlerts([...pilgrimAlerts, newAlert]);
      setAlertFormData({ type: '', message: '' });
      setShowAlertForm(false);
      setError(null);
    } catch (err: any) {
      console.error('Failed to create alert', err);
      setError(err?.response?.data?.message || 'Failed to create alert');
    }
  };

  const handleDeleteAlert = async (alertId: number) => {
    if (!window.confirm('Are you sure you want to delete this alert?')) {
      return;
    }

    try {
      await alertApi.delete(alertId);
      setPilgrimAlerts(pilgrimAlerts.filter(a => a.id !== alertId));
      setError(null);
    } catch (err: any) {
      console.error('Failed to delete alert', err);
      setError(err?.response?.data?.message || 'Failed to delete alert');
    }
  };

  const getAlertTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Medical': 'bg-red-100 text-red-700',
      'Dietary': 'bg-yellow-100 text-yellow-700',
      'Mobility': 'bg-blue-100 text-blue-700',
      'Allergy': 'bg-purple-100 text-purple-700',
      'Medication': 'bg-pink-100 text-pink-700',
      'Other': 'bg-gray-100 text-gray-700',
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const saveReservation = async () => {
    setError(null);
    setIsSaving(true);
    try {
      let payloadData = formData;
      const updatedFormData = await ensurePilgrimExists();
      if (updatedFormData) {
        payloadData = updatedFormData;
      }
      await ensurePassportRecord(payloadData);
      await ensurePassportRecord();
      let savedReservation: any;
      
      // Set hotel_id to first associated hotel for the reservation
      if (associatedHotels.length > 0) {
        payloadData = { ...payloadData, hotel_id: associatedHotels[0] };
      }
      
      if (isEdit) {
        await reservationApi.update(Number(id), payloadData as any);
        savedReservation = { id: Number(id) };
      } else {
        const created = await reservationApi.create(payloadData as any);
        savedReservation = created;
        if (payloadData.pilgrim_id && (payloadData as any).related_pilgrim_id && (payloadData as any).relation_type) {
          await relationshipApi.create({
            pilgrim_a_id: Number(payloadData.pilgrim_id),
            pilgrim_b_id: Number((payloadData as any).related_pilgrim_id),
            relation_type: (payloadData as any).relation_type,
          });
        }
      }
      
      // Sync associated hotels to package (add/remove hotels from package)
      if (formData.package_id) {
        try {
          const existingPkg = await packageApi.show(Number(formData.package_id));
          const existingHotelIds = (existingPkg.packageHotels || []).map((ph: any) => ph.hotel_id);
          const packageHotels = existingPkg.packageHotels || [];
          
          // Remove hotels that are no longer associated
          for (const ph of packageHotels) {
            if (!associatedHotels.includes(ph.hotel_id)) {
              console.log('Removing hotel from package:', ph.hotel_id);
              try {
                await packageHotelApi.delete(ph.id);
              } catch (err) {
                console.warn('Failed to remove hotel from package', err);
              }
            }
          }
          
          // Add any new hotels to the package
          for (const hotelId of associatedHotels) {
            if (!existingHotelIds.includes(hotelId)) {
              console.log('Adding hotel to package:', hotelId);
              await packageHotelApi.create({
                package_id: Number(formData.package_id),
                hotel_id: hotelId,
              });
            }
          }
          console.log('Synced hotels to package:', associatedHotels);
        } catch (packageErr) {
          console.error('Failed to sync hotels to package', packageErr);
        }
      }
      
      if (formData.package_id) {
        console.log('Handling transports for package:', formData.package_id);
        console.log('Associated transports:', associatedTransports);
        if (isEdit) {
          try {
            const existingPkg = await packageApi.show(Number(formData.package_id));
            const existingTransports = existingPkg.packageTransports || [];
            console.log('Existing package transports to delete:', existingTransports);
            for (const pt of existingTransports) {
              console.log('Deleting package transport with ID:', pt.id);
              await packageTransportApi.delete(pt.id);
            }
          } catch (err) {
            console.warn('Failed to delete existing transports', err);
          }
        }
        if (associatedTransports.length > 0) {
          console.log('Creating new transport associations, count:', associatedTransports.length);
          for (let i = 0; i < associatedTransports.length; i++) {
            const transport = associatedTransports[i];
            try {
              console.log('Creating transport association for transport:', transport.id);
              await packageTransportApi.create({
                package_id: Number(formData.package_id),
                transport_id: transport.id,
                direction: 'Outbound',
                segment_order: i + 1
              });
            } catch (err) {
              console.error('Failed to associate transport to package', err);
            }
          }
        } else {
          console.log('No transports to add, all existing transports have been deleted');
        }
      }
      navigate('/admin/reservations');
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || 'Failed to save reservation';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveReservation();
  };

  const handleDeleteReservation = async () => {
    if (!isEdit) {
      setError('Cannot delete a reservation that has not been created yet.');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this reservation?')) {
      return;
    }

    try {
      await reservationApi.delete(Number(id));
      navigate('/admin/reservations');
    } catch (err: any) {
      console.error('Failed to delete reservation', err);
      setError(err?.response?.data?.message || 'Failed to delete reservation');
    }
  };

  if (isLoading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="fixed inset-0 bg-gray-100 z-50 flex flex-col">
      {/* Header - Fixed at top */}
      <div className="bg-white shadow p-6 flex items-center justify-between flex-shrink-0 border-b">
        <h1 className="text-3xl font-bold text-gray-900">{isEdit ? 'Edit Reservation' : 'New Reservation'}</h1>
        <div className="space-x-2 flex">
          <Button variant="secondary" onClick={() => navigate('/admin/reservations')}>
            Close
          </Button>
          <Button
            variant="danger"
            disabled={!isEdit}
            onClick={handleDeleteReservation}
            title="Delete reservation"
            className="!px-3 !py-2"
          >
            <Trash2 size={16} />
            <span className="sr-only">Delete</span>
          </Button>
          <Button
            type="button"
            isLoading={isSaving}
            onClick={saveReservation}
            title="Save reservation"
            className="!px-3 !py-2"
          >
            <Save size={16} />
            <span className="sr-only">Save</span>
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-3 flex-shrink-0">{error}</div>}

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="w-full min-h-full">

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        {/* Row 1: Type Pack, Type Pilgrim, Agent Detected */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Type Pack */}
          <div className="bg-white rounded-lg shadow p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Type Pack</label>
            <div className="flex items-center gap-2">
              <select name="package_id" value={formData.package_id ?? ''} onChange={handleChange} className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                <option value="">Select package</option>
                {packages && packages.map((p) => (
                  <option key={p.id} value={p.id}>{p.type_pack}</option>
                ))}
              </select>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow transition flex-shrink-0"
                title="Add Pack"
                onClick={handleOpenPackModal}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Type Pilgrim */}
          <div className="bg-white rounded-lg shadow p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilgrim</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                list="pilgrim-options"
                value={pilgrimSearchTerm}
                onChange={(e) => handlePilgrimInputChange(e.target.value)}
                className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Search or type name"
              />
              <datalist id="pilgrim-options">
                {pilgrims && pilgrims.map((p) => (
                  <option key={p.id} value={getPilgrimDisplayName(p)} />
                ))}
              </datalist>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow transition flex-shrink-0"
                title="Add Pilgrim"
                onClick={handleOpenPilgrimModal}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Agent Detected */}
          <div className="bg-white rounded-lg shadow p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Agent</label>
            <select name="agent_id" value={(formData as any).agent_id ?? ''} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
              <option value="">-- Select Agent --</option>
              {agents && agents.map((a) => (
                <option key={a.id} value={a.id}>{a.nom || a.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Column 1: Personal Details */}
          <div className="bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b">Personal Details</h3>
            <div className="space-y-2">
              <Input label="Tel 1" name="tel_1" value={(formData as any).tel_1 ?? ''} onChange={handleChange} />
              <Input label="Tel 2" name="tel_2" value={(formData as any).tel_2 ?? ''} onChange={handleChange} />
              <div>
                <label className="block text-sm font-medium text-gray-700">Type Pilgrim</label>
                <select
                  name="type_pilgrim"
                  value={(formData as any).type_pilgrim ?? 'Nouveau'}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Nouveau">Nouveau</option>
                  <option value="Expérimenté">Expérimenté</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Sexe</label>
                <select name="sexe" value={(formData as any).sexe ?? 'Homme'} onChange={handleChange} className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                </select>
              </div>
              
              <Input label="Nom Francais" name="nom_francais" value={(formData as any).nom_francais ?? ''} onChange={handleChange} />
              <Input label="Prenom Francais" name="prenom_francais" value={(formData as any).prenom_francais ?? ''} onChange={handleChange} />
              <Input label="Nom Arabe" name="nom_arabe" value={(formData as any).nom_arabe ?? ''} onChange={handleChange} />
              <Input label="Prenom Arabe" name="prenom_arabe" value={(formData as any).prenom_arabe ?? ''} onChange={handleChange} />
              <Input label="Date de Naissance" name="date_naissance" type="date" value={(formData as any).date_naissance ?? ''} onChange={handleChange} />
              <Input label="Ville" name="ville" value={(formData as any).ville ?? ''} onChange={handleChange} />
            </div>
          </div>

          {/* Column 2: Trip & Documents */}
          <div className="bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b">Trip & Documents</h3>
            <div className="space-y-2">
              {/* Passport */}
              <div>
                <label className="block text-sm font-medium text-gray-700">N° Passeport</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    list="passport-options"
                    name="passport_number"
                    value={(formData as any).passport_number ?? ''}
                    onChange={handleChange}
                    className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter passport number"
                    required
                  />
                  <datalist id="passport-options">
                    {(passports || []).map((passport) => (
                      <option key={passport.id} value={passport.numero_passeport} />
                    ))}
                  </datalist>
                  <button
                    type="button"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow transition flex-shrink-0"
                    title="Add Passport"
                    onClick={handleOpenPassportModal}
                    disabled={!formData.pilgrim_id}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <Input
                label="Date Delivrance"
                type="date"
                name="passport_date_delivrance"
                value={(formData as any).passport_date_delivrance ?? ''}
                onChange={handleChange}
                required
              />
              <Input
                label="Date Expiration"
                type="date"
                name="passport_date_expiration"
                value={(formData as any).passport_date_expiration ?? ''}
                onChange={handleChange}
                required
              />

              {/* Event */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Event</label>
                <select name="event_id" value={(formData as any).event_id ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                  <option value="">-- Select Event --</option>
                  {events && events.map((e) => (
                    <option key={e.id} value={e.id}>{e.name || `Event ${e.id}`}</option>
                  ))}
                </select>
              </div>

              {/* Programme */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Programme</label>
                <textarea name="programme" value={(formData as any).programme ?? ''} onChange={handleChange} className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 h-16" />
              </div>

              {/* Hotel - Two Column Layout with Transfer */}
              <div className="col-span-1 md:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-3">Hôtels</label>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
                  {/* Available Hotels */}
                  <div className="md:col-span-2 border border-gray-300 rounded overflow-hidden flex flex-col bg-white">
                    <div className="bg-gray-50 px-3 py-2 border-b border-gray-300">
                      <h3 className="text-sm font-medium text-gray-700">Hôtels disponibles</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-48">
                      {availableHotels && availableHotels.length > 0 ? (
                        <ul className="divide-y divide-gray-200">
                          {availableHotels.map((hotel) => (
                            <li key={hotel.id} className="p-0">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!associatedHotels.includes(hotel.id)) {
                                      // Add to associated hotels and load rooms
                                      setAssociatedHotels([...associatedHotels, hotel.id]);
                                      loadRoomsForHotel(hotel.id);
                                    }
                                  }}
                                  className={`flex-1 text-left px-3 py-2 text-sm hover:bg-blue-50 transition ${
                                    associatedHotels.includes(hotel.id) ? 'bg-blue-100 font-medium' : 'bg-white'
                                  }`}
                                >
                                  <div className="font-medium text-gray-900">{hotel.nom}</div>
                                  <div className="text-xs text-gray-500">{hotel.ville}</div>
                                </button>
                                {!associatedHotels.includes(hotel.id) && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAssociatedHotels([...associatedHotels, hotel.id]);
                                      loadRoomsForHotel(hotel.id);
                                    }}
                                    className="px-2 py-2 text-green-600 hover:bg-green-100 transition flex-shrink-0"
                                    title="Ajouter"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="p-3 text-sm text-gray-500 text-center">Aucun hôtel disponible</div>
                      )}
                    </div>
                  </div>

                  {/* Transfer Buttons - Center */}
                  <div className="md:col-span-1 flex flex-col justify-center items-center gap-2">
                    {associatedHotels.length > 0 ? (
                      <>
                        <div className="text-xs text-gray-600 font-medium">{associatedHotels.length} hôtel(s)</div>
                        <button
                          type="button"
                          onClick={() => setAssociatedHotels([])}
                          className="w-10 h-10 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded transition"
                          title="Effacer tous"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    ) : (
                      <div className="text-xs text-gray-400 text-center px-2">Ajoutez des hôtels</div>
                    )}
                  </div>

                  {/* Selected Hotels */}
                  <div className="md:col-span-2 border border-gray-300 rounded overflow-hidden flex flex-col bg-white">
                    <div className="bg-gray-50 px-3 py-2 border-b border-gray-300">
                      <h3 className="text-sm font-medium text-gray-700">Hôtels associés</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-96">
                      {associatedHotels.length > 0 && availableHotels ? (
                        <div className="divide-y divide-gray-200">
                          {availableHotels
                            .filter((h) => associatedHotels.includes(h.id))
                            .map((hotel) => (
                              <div key={hotel.id} className="p-0 bg-green-50">
                                {/* Hotel Header */}
                                <div className="flex items-center gap-2 border-b border-green-200 px-3 py-2">
                                  <div className="flex-1">
                                    <div className="font-medium text-gray-900">{hotel.nom}</div>
                                    <div className="text-xs text-gray-500">{hotel.ville}</div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setAssociatedHotels(associatedHotels.filter(id => id !== hotel.id));
                                      setRoomsByHotel((prev) => {
                                        const updated = { ...prev };
                                        delete updated[hotel.id];
                                        return updated;
                                      });
                                    }}
                                    className="px-2 py-1 text-red-600 hover:bg-red-100 transition flex-shrink-0 rounded"
                                    title="Supprimer"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                  </button>
                                </div>

                                {/* Rooms for this Hotel */}
                                <div className="px-3 py-2 bg-white">
                                  <div className="text-xs font-medium text-gray-600 mb-2">Chambres</div>
                                  {roomsByHotel[hotel.id] && roomsByHotel[hotel.id].length > 0 ? (
                                    <select
                                      value={formData.room_id?.toString() || ''}
                                      onChange={(e) => {
                                        const roomId = e.target.value ? Number(e.target.value) : undefined;
                                        setFormData((prev) => ({
                                          ...prev,
                                          room_id: roomId,
                                        }));
                                      }}
                                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 bg-white"
                                    >
                                      <option value="">Sélectionner une chambre...</option>
                                      {roomsByHotel[hotel.id]
                                        .filter((room: any) => room.type && room.type.trim() !== '' && room.type !== '-')
                                        .map((room: any) => (
                                          <option key={room.id} value={room.id}>
                                            {room.type} {room.capacity ? `(${room.capacity} pers)` : ''} {room.price_per_night ? `- ${room.price_per_night}€/nuit` : ''}
                                          </option>
                                        ))}
                                    </select>
                                  ) : (
                                    <div className="text-xs text-gray-500 p-2 bg-gray-100 rounded text-center">Aucune chambre disponible</div>
                                  )}
                                </div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="p-3 text-sm text-gray-500 text-center">Aucun hôtel sélectionné</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

             

              {/* Related Pilgrim & Relation Type */}
              <div>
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
                  className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select related pilgrim</option>
                  {pilgrims && pilgrims.map((p) => (
                    <option key={p.id} value={p.id}>{p.full_name ?? `${p.nom_francais} ${p.prenom_francais}`}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Relation Type</label>
                <select
                  name="relation_type"
                  value={(formData as any).relation_type ?? ''}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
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
          </div>

          {/* Column 3: Payment & Alerts */}
          <div className="bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b">Payment & Status</h3>
            <div className="space-y-2">
              <Input label="Total Prix" name="total_prix" type="number" value={(formData as any).total_prix ?? 0} onChange={handleChange} />
              <Input label="Montant Payé" name="montant_paye" type="number" value={(formData as any).montant_paye ?? 0} onChange={handleChange} />
              <Input label="Solde Restant" name="remaining_balance" type="number" value={(formData as any).remaining_balance ?? 0} onChange={handleChange} />

              {/* Transport Section */}
              <div className="pt-4 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-2">Transport Status</label>
                <select name="transport_status" value={(formData as any).transport_status ?? ''} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500">
                  <option value="">Select</option>
                  <option value="Sans transport">Sans transport</option>
                  <option value="Avec transport">Avec transport</option>
                </select>

                {(formData as any).transport_status === 'Avec transport' && (
                  <>
                    <div className="mt-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Transport</label>
                      <div className="flex items-center gap-2">
                        <select 
                          value={selectedTransport ?? ''} 
                          onChange={(e) => setSelectedTransport(e.target.value ? Number(e.target.value) : null)} 
                          className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          disabled={!formData.package_id}
                        >
                          <option value="">Select transport</option>
                          {availableTransports && availableTransports.map((t) => (
                            <option key={t.id} value={t.id}>{t.type} - {t.provider}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700 shadow transition flex-shrink-0"
                          title="Add Transport"
                          onClick={handleAddTransportToPackage}
                          disabled={!selectedTransport || !formData.package_id}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    {associatedTransports.length > 0 && (
                      <div className="mt-3 p-2 bg-gray-50 border border-gray-200 rounded space-y-2 max-h-48 overflow-y-auto">
                        {associatedTransports.map((t, idx) => (
                          <div key={`transport-${t.id}-${idx}`} className="flex items-center justify-between p-2 bg-white border rounded text-sm">
                            <div className="font-medium">{idx + 1}. {t.type} - {t.provider}</div>
                            <button
                              type="button"
                              onClick={async (e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                try {
                                  await apiClient.getInstance().post('/internal-logs', {
                                    message: 'Frontend: transport remove clicked',
                                    context: { transport_id: t.id, package_id: formData.package_id }
                                  });
                                } catch (logErr) {
                                  console.warn('Failed to send internal log', logErr);
                                }
                                try {
                                  if (formData.package_id) {
                                    await apiClient.getInstance().post('/package-transports/unlink', {
                                      package_id: Number(formData.package_id),
                                      transport_id: t.id,
                                    });
                                  }
                                } catch (unlinkErr: any) {
                                  console.warn('Failed to unlink transport on server', unlinkErr?.response?.data || unlinkErr);
                                }
                                handleRemoveTransportFromPackage(t.id);
                              }}
                              className="text-red-600 hover:text-red-800 text-xs font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Alerts Section */}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Alerts</label>
                  {formData.pilgrim_id && (
                    <button
                      type="button"
                      onClick={() => setShowAlertForm(!showAlertForm)}
                      className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                    >
                      <Plus size={14} /> Add
                    </button>
                  )}
                </div>

                {showAlertForm && formData.pilgrim_id && (
                  <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded space-y-2">
                    <select 
                      value={alertFormData.type}
                      onChange={(e) => setAlertFormData({ ...alertFormData, type: e.target.value })}
                      className="w-full p-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">-- Select Type --</option>
                      <option value="Medical">Medical</option>
                      <option value="Dietary">Dietary</option>
                      <option value="Mobility">Mobility</option>
                      <option value="Allergy">Allergy</option>
                      <option value="Medication">Medication</option>
                      <option value="Other">Other</option>
                    </select>
                    <textarea 
                      value={alertFormData.message}
                      onChange={(e) => setAlertFormData({ ...alertFormData, message: e.target.value })}
                      placeholder="Message..." 
                      className="w-full p-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 h-12"
                    />
                    <button
                      type="button"
                      onClick={handleAddAlert}
                      className="w-full py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition"
                    >
                      Save Alert
                    </button>
                  </div>
                )}

                {pilgrimAlerts.length > 0 && (
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {pilgrimAlerts.map((alert) => (
                      <div key={alert.id} className={`flex items-center justify-between p-2 text-sm rounded ${getAlertTypeColor(alert.type)} bg-opacity-10`}>
                        <div>
                          <span className="font-semibold">{alert.type}:</span> {alert.message}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteAlert(alert.id)}
                          className="text-red-600 hover:text-red-800 text-xs font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Commentary Section */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-3">
          <h3 className="text-lg font-semibold mb-3">Commentary</h3>
          <textarea name="commentaire" value={(formData as any).commentaire ?? ''} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 h-20" placeholder="Additional notes..." />
        </div>

        {/* Form Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <Button type="button" variant="secondary" onClick={() => navigate('/admin/reservations')}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSaving}>
            {isEdit ? 'Update Reservation' : 'Create Reservation'}
          </Button>
        </div>
      </form>

      {/* Modal for creating a new pack */}
      <Modal open={showPackModal} onClose={() => setShowPackModal(false)} title="Create New Pack">
        <form onSubmit={handleCreatePack} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Type Pack</label>
            <input
              type="text"
              value={packType}
              onChange={(e) => setPackType(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input
              type="text"
              value={packCategory}
              onChange={(e) => setPackCategory(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Programme</label>
            <input
              type="text"
              value={packProgramme}
              onChange={(e) => setPackProgramme(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Agent</label>
            <select
              value={packAgentId || ''}
              onChange={(e) => setPackAgentId(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select agent</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>{agent.nom}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Event</label>
            <div className="flex items-center space-x-2">
              <select
                value={packEventId || ''}
                onChange={(e) => setPackEventId(Number(e.target.value))}
                className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select event</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>{event.code} - {event.depart_city}</option>
                ))}
              </select>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700 shadow transition"
                title="Add Event"
                onClick={handleOpenEventModal}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          {packError && <div className="text-red-600 text-sm">{packError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowPackModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isPackLoading}>
              Create Pack
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal for creating a new event */}
      <Modal open={showEventModal} onClose={() => setShowEventModal(false)} title="Create New Event">
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Event Code</label>
            <input
              type="text"
              value={eventCode}
              onChange={(e) => setEventCode(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Event Name</label>
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Event Date</label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Depart Date</label>
            <input
              type="date"
              value={eventDepartDate}
              onChange={(e) => setEventDepartDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Return Date</label>
            <input
              type="date"
              value={eventReturnDate}
              onChange={(e) => setEventReturnDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Depart City</label>
            <input
              type="text"
              value={eventDepartCity}
              onChange={(e) => setEventDepartCity(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Destinations</label>
            <input
              type="text"
              value={eventDestinations}
              onChange={(e) => setEventDestinations(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={eventDescription}
              onChange={(e) => setEventDescription(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
            />
          </div>
          {eventError && <div className="text-red-600 text-sm">{eventError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowEventModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isEventLoading}>
              Create Event
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={showPilgrimModal} onClose={() => setShowPilgrimModal(false)} title="Create New Pilgrim">
        <form onSubmit={handleCreatePilgrim} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Type Pilgrim</label>
            <select
              value={pilgrimType}
              onChange={(e) => setPilgrimType(e.target.value as 'Nouveau' | 'Expérimenté')}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="Nouveau">Nouveau</option>
              <option value="Expérimenté">Expérimenté</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Sexe</label>
            <select
              value={pilgrimSexe}
              onChange={(e) => setPilgrimSexe(e.target.value as 'Homme' | 'Femme')}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="Homme">Homme</option>
              <option value="Femme">Femme</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nom Français</label>
            <input
              type="text"
              value={pilgrimNomFrancais}
              onChange={(e) => setPilgrimNomFrancais(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Prénom Français</label>
            <input
              type="text"
              value={pilgrimPrenomFrancais}
              onChange={(e) => setPilgrimPrenomFrancais(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nom Arabe</label>
            <input
              type="text"
              value={pilgrimNomArabe}
              onChange={(e) => setPilgrimNomArabe(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Prénom Arabe</label>
            <input
              type="text"
              value={pilgrimPrenomArabe}
              onChange={(e) => setPilgrimPrenomArabe(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date de Naissance</label>
            <input
              type="date"
              value={pilgrimDateNaissance}
              onChange={(e) => setPilgrimDateNaissance(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Ville</label>
            <input
              type="text"
              value={pilgrimVille}
              onChange={(e) => setPilgrimVille(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone 1</label>
            <input
              type="text"
              value={pilgrimTel1}
              onChange={(e) => setPilgrimTel1(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone 2</label>
            <input
              type="text"
              value={pilgrimTel2}
              onChange={(e) => setPilgrimTel2(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Type Diabète</label>
            <input
              type="text"
              value={pilgrimTypeDiabete}
              onChange={(e) => setPilgrimTypeDiabete(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Commentaire</label>
            <textarea
              value={pilgrimCommentaire}
              onChange={(e) => setPilgrimCommentaire(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
            />
          </div>
          {pilgrimError && <div className="text-red-600 text-sm">{pilgrimError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowPilgrimModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isPilgrimLoading}>
              Create Pilgrim
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={showPassportModal} onClose={() => setShowPassportModal(false)} title="Create New Passport">
        <form onSubmit={handleCreatePassport} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Numéro de Passeport</label>
            <input
              type="text"
              value={passportNumero}
              onChange={(e) => setPassportNumero(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date de Délivrance</label>
            <input
              type="date"
              value={passportDateDelivrance}
              onChange={(e) => setPassportDateDelivrance(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date d'Expiration</label>
            <input
              type="date"
              value={passportDateExpiration}
              onChange={(e) => setPassportDateExpiration(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          {passportError && <div className="text-red-600 text-sm">{passportError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowPassportModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isPassportLoading}>
              Create Passport
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={showHotelModal} onClose={() => setShowHotelModal(false)} title="Create New Hotel">
        <form onSubmit={handleCreateHotel} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Hotel Name</label>
            <input
              type="text"
              value={hotelNom}
              onChange={(e) => setHotelNom(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input
              type="text"
              value={hotelVille}
              onChange={(e) => setHotelVille(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Distance to Mosque (km)</label>
            <input
              type="number"
              value={hotelDistanceMasjid}
              onChange={(e) => setHotelDistanceMasjid(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>
          {hotelError && <div className="text-red-600 text-sm">{hotelError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowHotelModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isHotelLoading}>
              Create Hotel
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={showTransportModal} onClose={() => setShowTransportModal(false)} title="Create New Transport">
        <form onSubmit={handleCreateTransport} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Transport Type</label>
            <select
              value={transportType}
              onChange={(e) => setTransportType(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select type</option>
              <option value="Bus">Bus</option>
              <option value="Car">Car</option>
              <option value="Van">Van</option>
              <option value="Minibus">Minibus</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Provider</label>
            <input
              type="text"
              value={transportProvider}
              onChange={(e) => setTransportProvider(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Depart City</label>
            <input
              type="text"
              value={transportDepartCity}
              onChange={(e) => setTransportDepartCity(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Arrive City</label>
            <input
              type="text"
              value={transportArriveCity}
              onChange={(e) => setTransportArriveCity(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Depart Date</label>
            <input
              type="date"
              value={transportDepartDate}
              onChange={(e) => setTransportDepartDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Arrive Date</label>
            <input
              type="date"
              value={transportArriveDate}
              onChange={(e) => setTransportArriveDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              value={transportPrice}
              onChange={(e) => setTransportPrice(Number(e.target.value))}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
            />
          </div>
          {transportError && <div className="text-red-600 text-sm">{transportError}</div>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setShowTransportModal(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isTransportLoading}>
              Create Transport
            </Button>
          </div>
        </form>
      </Modal>
        </div>
      </div>
    </div>
  );
};
