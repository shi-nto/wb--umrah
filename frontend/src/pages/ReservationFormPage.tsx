import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { reservationApi } from '../api/reservations';
import { pilgrimApi } from '../api/pilgrims';
import { packageApi, relationshipApi, passportInfoApi, agentApi, eventApi, hotelApi, transportApi } from '../api';
import { authApi } from '../api/auth';
import { roomApi } from '../api/index';
import type { Reservation, Pilgrim, Package as Pack, Hotel, Event, Relationship, Agent, User } from '../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Plus } from 'lucide-react';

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
      setCurrentUser(user.data);
      // If user is an agent, use their ID as agent, otherwise don't auto-set
      if (user.data.role === 'agent') {
        setPackAgentId(user.data.id);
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
        room_id: r.room_id || undefined,
        total_prix: r.total_prix || 0,
        montant_paye: r.montant_paye || 0,
        selectionne: r.selectionne || false,
        transport_status: (r as any).transport_status || '', // Add transport status
        commentaire: (r as any).commentaire || '',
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

      const firstHotel = hotels.length > 0 ? hotels[0] : null;

      console.log('Resolved package:', { pkg, hotels, transports, firstHotel });

      const resolvedEventId = pkg.event_id ?? (pkg.event?.id ?? undefined);
      const resolvedProgramme = pkg.programme ?? '';

      // hotel fallback: try phList[0].hotel_id if firstHotel not found
      const fallbackHotelId = firstHotel?.id ?? phList[0]?.hotel_id ?? phList[0]?.hotel?.id;

      setFormData((prev) => ({
        ...prev,
        programme: resolvedProgramme,
        event_id: resolvedEventId,
        hotel_id: fallbackHotelId,
        room_id: undefined, // reset room
        transport_status: transports.length > 0 ? 'Avec transport' : 'Sans transport',
      }));

      setAvailableHotels(hotels);
      setAvailableTransports(transports);
      setAssociatedTransports(transports);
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
        room_id: undefined, // reset room
      }));
    } catch (err) {
      console.error('Failed to load rooms', err);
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
          date_naissance: pilgrim.date_naissance || '',
          ville: pilgrim.ville || '',
        }));
      }
      
      // Load passports for this pilgrim
      if (pilgrimId) {
        const passportList = await passportInfoApi.list(1, pilgrimId);
        setPassports(passportList.data || []);
      }

      // Load relationships for this pilgrim
      const relsList = await relationshipApi.list(1, pilgrimId);
      setRelationships(relsList.data || []);
    } catch (err) {
      console.error('Failed to load pilgrim details', err);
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
    setAssociatedTransports(prev => prev.filter(t => t.id !== transportId));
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
        if (formData.pilgrim_id && (formData as any).related_pilgrim_id && (formData as any).relation_type) {
          await relationshipApi.create({
            pilgrim_a_id: Number(formData.pilgrim_id),
            pilgrim_b_id: Number((formData as any).related_pilgrim_id),
            relation_type: (formData as any).relation_type,
          });
        }
      }
      
      // Save associated transports to package if any
      if (formData.package_id && associatedTransports.length > 0) {
        for (let i = 0; i < associatedTransports.length; i++) {
          const transport = associatedTransports[i];
          try {
            // Create package-transport association via API
            await (window as any).packageTransportApi?.create({
              package_id: formData.package_id,
              transport_id: transport.id,
              direction: 'Outbound',
              segment_order: i + 1
            });
          } catch (err) {
            console.error('Failed to associate transport to package', err);
          }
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
              <div className="flex items-center gap-2">
                <select name="package_id" value={formData.package_id ?? ''} onChange={handleChange} className="flex-1 max-w-full mt-1 p-2 border rounded">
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

            <div>
              <label className="block text-sm font-medium text-gray-700">Pilgrim</label>
              <div className="flex items-center gap-2">
                <select name="pilgrim_id" value={formData.pilgrim_id ?? ''} onChange={handleChange} className="flex-1 max-w-full mt-1 p-2 border rounded">
                  <option value="">Select pilgrim</option>
                  {pilgrims && pilgrims.map((p) => (
                    <option key={p.id} value={p.id}>{p.full_name ?? `${p.nom_francais} ${p.prenom_francais}`}</option>
                  ))}
                </select>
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
              <div className="flex items-center gap-2">
                <select
                  name="passport_number"
                  value={(formData as any).passport_number ?? ''}
                  onChange={handleChange}
                  className="flex-1 min-w-0 max-w-full mt-1 p-2 border rounded"
                  disabled={!passports.length}
                >
                  <option value="">Select passport</option>
                  {passports && passports.map((passport) => (
                    <option key={passport.id} value={passport.numero_passeport}>
                      {passport.numero_passeport} ({passport.date_delivrance} - {passport.date_expiration})
                    </option>
                  ))}
                </select>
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
              <div className="flex items-center gap-2">
                <select name="hotel_id" value={(formData as any).hotel_id ?? ''} onChange={handleChange} className="flex-1 max-w-full mt-1 p-2 border rounded">
                  <option value="">Select hotel</option>
                  {availableHotels && availableHotels.map((h) => (
                    <option key={h.id} value={h.id}>{h.nom} ({h.ville})</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow transition flex-shrink-0"
                  title="Add Hotel"
                  onClick={handleOpenHotelModal}
                >
                  <Plus size={16} />
                </button>
              </div>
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
              <div className="flex items-center gap-2">
                <select name="transport_status" value={(formData as any).transport_status ?? ''} onChange={handleChange} className="flex-1 max-w-full mt-1 p-2 border rounded">
                  <option value="">Select</option>
                  <option value="Sans transport">Sans transport</option>
                  <option value="Avec transport">Avec transport</option>
                </select>
                {(formData as any).transport_status === 'Avec transport' && (
                  <button
                    type="button"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow transition flex-shrink-0"
                    title="Add Transport"
                    onClick={handleOpenTransportModal}
                    disabled={!formData.package_id}
                  >
                    <Plus size={16} />
                  </button>
                )}
              </div>
            </div>

            {(formData as any).transport_status === 'Avec transport' && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Add Transport to Package</label>
                <div className="flex items-center gap-2">
                  <select 
                    value={selectedTransport ?? ''} 
                    onChange={(e) => setSelectedTransport(e.target.value ? Number(e.target.value) : null)} 
                    className="flex-1 max-w-full mt-1 p-2 border rounded w-full"
                    disabled={!formData.package_id}
                  >
                    <option value="">Select transport</option>
                    {availableTransports && availableTransports.map((t) => (
                      <option key={t.id} value={t.id}>{t.type} - {t.provider} ({t.depart_city} → {t.arrive_city})</option>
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

                {associatedTransports.length > 0 && (
                  <div className="mt-4 p-3 border rounded bg-gray-50">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Associated Transports</label>
                    <div className="space-y-2">
                      {associatedTransports.map((t, idx) => (
                        <div key={t.id} className="flex items-center justify-between p-2 bg-white border rounded">
                          <div className="text-sm">
                            <div className="font-medium">{idx + 1}. {t.type} - {t.provider}</div>
                            <div className="text-gray-600">{t.depart_city} → {t.arrive_city}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveTransportFromPackage(t.id)}
                            className="text-red-600 hover:text-red-800 text-sm font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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
  );
};
