// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
  password_confirmation: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role?: 'admin' | 'agent';
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Pilgrim Types
export interface PassportInfo {
  id: number;
  pilgrim_id: number;
  numero_passeport: string;
  date_delivrance?: string;
  date_expiration?: string;
  created_at: string;
  updated_at: string;
}

export interface Pilgrim {
  id: number;
  type_pilgrim: 'Nouveau' | 'Expérimenté';
  sexe: 'Homme' | 'Femme';
  nom_francais: string;
  prenom_francais: string;
  nom_arabe?: string;
  prenom_arabe?: string;
  full_name?: string;
  date_naissance: string;
  ville: string;
  tel_1: string;
  tel_2?: string;
  type_diabete?: string;
  commentaire?: string;
  agent_id?: number;
  agent?: User;
  passportInfo?: PassportInfo;
  created_at: string;
  updated_at: string;
}

// Event Types
export interface Event {
  id: number;
  code: string;
  name: string;
  date: string;
  location?: string;
  depart_date?: string;
  return_date?: string;
  depart_city?: string;
  destinations?: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

// Package Types
export interface Package {
  id: number;
  type_pack: string;
  category: string;
  programme: string;
  agent_id: number;
  event_id: number;
  agent?: User;
  event?: Event;
  packageHotels?: PackageHotel[];
  packageTransports?: PackageTransport[];
  packageRooms?: PackageRoom[];
  note?: string;
  created_at: string;
  updated_at: string;
}

// Hotel & Room Types
export interface Hotel {
  id: number;
  nom: string;
  ville: string;
  distance_masjid: number;
  created_at: string;
  updated_at: string;
}

export interface Room {
  id: number;
  hotel_id: number;
  type: string;
  capacity: number;
  price_per_night: number;
  hotel?: Hotel;
  created_at: string;
  updated_at: string;
}

// Transport Types
export interface Transport {
  id: number;
  type: string;
  provider: string;
  depart_city: string;
  arrive_city: string;
  depart_date: string;
  arrive_date: string;
  status: 'Available' | 'Booked' | 'Cancelled';
  reference: string;
  price: number;
  created_at: string;
  updated_at: string;
}

// Reservation Types
export interface Reservation {
  id: number;
  pilgrim_id: number;
  package_id: number;
  room_id: number;
  total_prix: number;
  montant_paye: number;
  remaining_balance?: number;
  selectionne: boolean;
  pilgrim?: Pilgrim;
  package?: Package;
  room?: Room;
  created_at: string;
  updated_at: string;
}

// Agent Types
export interface Agent {
  id: number;
  nom: string;
  telephone: string;
  created_at: string;
  updated_at: string;
}

// Package Hotel Types
export interface PackageHotel {
  id: number;
  package_id: number;
  hotel_id: number;
  hotel?: Hotel;
  created_at: string;
  updated_at: string;
}

// Package Transport Types
export interface PackageTransport {
  id: number;
  package_id: number;
  transport_id: number;
  transport?: Transport;
  created_at: string;
  updated_at: string;
}

// Package Room Types
export interface PackageRoom {
  id: number;
  package_id: number;
  room_id: number;
  room?: Room;
  created_at: string;
  updated_at: string;
}

// Relationship Types
export interface Relationship {
  id: number;
  pilgrim_a_id: number;
  pilgrim_b_id: number;
  relation_type: string;
  pilgrim_a?: Pilgrim;
  pilgrim_b?: Pilgrim;
  created_at: string;
  updated_at: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string;
    last: string;
    next: string | null;
    prev: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

// Alert Types
export interface Alert {
  id: number;
  pilgrim_id: number;
  pilgrim?: Pilgrim;
  type: string;
  message: string;
  created_at?: string;
  updated_at?: string;
}

// Error Response
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

