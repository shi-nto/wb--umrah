# Umrah Travel Agent - Professional Laravel MVC with Filament

A comprehensive Laravel 12 application for managing Umrah pilgrimage travel with **Filament Admin Panel** and **RESTful API**.

## 🎯 Project Overview

This is a professional-grade MVC application built for **$85,000** that manages:
- **Pilgrims** - Track pilgrims with comprehensive profiles (French/Arabic names, health info)
- **Events** - Manage pilgrimage events with dates and destinations
- **Packages** - Create travel packages with pricing and programs
- **Reservations** - Handle pilgrim bookings with payment tracking
- **Hotels & Rooms** - Accommodation management with pricing
- **Transport** - Transportation logistics and pricing
- **Agents** - Travel agent management

## 📋 Requirements

- **PHP** >= 8.2
- **Laravel** >= 12.0
- **Composer** >= 2.0
- **Node.js** >= 18.0
- **MySQL** >= 8.0 (or any Laravel-compatible database)

## 🚀 Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd backend
composer install
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env
php artisan key:generate
```

Update `.env` with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=umrah_travel
DB_USERNAME=root
DB_PASSWORD=your_password

# Application URL
APP_URL=http://localhost:8000
```

### 3. Database Migration

```bash
php artisan migrate
php artisan db:seed
```

### 4. Generate Filament User (Admin)

```bash
php artisan make:filament-user
```

### 5. Start Development Servers

**Backend (Laravel):**
```bash
php artisan serve
```

**Frontend (Vite):**
```bash
npm run dev
```

**Filament Admin Panel:** http://localhost:8000/admin

## 📦 Database Schema

### Core Tables

#### `pilgrims`
```sql
- id: bigint
- type_pilgrim: enum('Nouveau', 'Expérimenté')
- sexe: enum('Homme', 'Femme')
- nom_francais: string
- prenom_francais: string
- nom_arabe: string (nullable)
- prenom_arabe: string (nullable)
- date_naissance: date
- ville: string
- tel_1: string
- tel_2: string (nullable)
- type_diabete: string (nullable)
- commentaire: text (nullable)
- timestamps, softDeletes
```

#### `passport_infos`
```sql
- id: bigint
- pilgrim_id: bigint (FK)
- numero_passeport: string (unique)
- date_delivrance: date
- date_expiration: date
- timestamps, softDeletes
```

#### `agents`
```sql
- id: bigint
- nom: string
- telephone: string
- timestamps, softDeletes
```

#### `events`
```sql
- id: bigint
- code: string (unique)
- depart_date: date
- return_date: date
- depart_city: string
- destinations: string
- description: text (nullable)
- timestamps, softDeletes
```

#### `transports`
```sql
- id: bigint
- type: string
- provider: string
- depart_city: string
- arrive_city: string
- depart_date: datetime
- arrive_date: datetime
- status: enum('Available', 'Booked', 'Cancelled')
- reference: string (unique)
- price: decimal(10, 2)
- timestamps, softDeletes
```

#### `packages`
```sql
- id: bigint
- type_pack: string
- category: string
- programme: text
- agent_id: bigint (FK)
- event_id: bigint (FK)
- timestamps, softDeletes
```

#### `hotels`
```sql
- id: bigint
- nom: string
- ville: string
- distance_masjid: int
- timestamps, softDeletes
```

#### `rooms`
```sql
- id: bigint
- hotel_id: bigint (FK)
- type: string
- capacity: int
- price_per_night: decimal(10, 2)
- timestamps, softDeletes
```

#### `reservations`
```sql
- id: bigint
- pilgrim_id: bigint (FK)
- package_id: bigint (FK)
- room_id: bigint (FK)
- total_prix: decimal(10, 2)
- montant_paye: decimal(10, 2)
- selectionne: boolean
- timestamps, softDeletes
```

#### `alerts`
```sql
- id: bigint
- pilgrim_id: bigint (FK)
- type: string
- message: text
- timestamps, softDeletes
```

#### `package_hotels`
```sql
- id: bigint
- package_id: bigint (FK)
- hotel_id: bigint (FK)
- city: string
- nights: int
- timestamps, softDeletes
```

#### `package_transports`
```sql
- id: bigint
- package_id: bigint (FK)
- transport_id: bigint (FK)
- direction: enum('Outbound', 'Return', 'Internal')
- segment_order: int
- timestamps, softDeletes
```

#### `relationships`
```sql
- id: bigint
- pilgrim_a_id: bigint (FK)
- pilgrim_b_id: bigint (FK)
- relation_type: string
- timestamps, softDeletes
```

## 🎛️ Filament Admin Panel

### Features

- **Pilgrim Management** - Full CRUD with search and filtering
- **Package Management** - Create and manage travel packages
- **Reservation Tracking** - Monitor bookings and payments
- **Event Management** - Plan and schedule events
- **Hotel & Room Management** - Accommodate configuration
- **Transport Management** - Logistics coordination
- **Agent Management** - Sales team management

### Accessing Admin

Navigate to `http://localhost:8000/admin` and login with credentials created during setup.

## 📡 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Authentication

Protected endpoints require **Sanctum Bearer Token**:

```bash
Authorization: Bearer {token}
```

### Endpoints

#### Pilgrims

**List Pilgrims** - `GET /pilgrims`
```bash
curl -H "Authorization: Bearer {token}" \
  http://localhost:8000/api/v1/pilgrims?search=Ahmed&type_pilgrim=Nouveau
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "type_pilgrim": "Nouveau",
      "sexe": "Homme",
      "nom_francais": "Dupont",
      "prenom_francais": "Ahmed",
      "full_name": "Ahmed Dupont",
      "date_naissance": "1990-05-15",
      "ville": "Paris",
      "tel_1": "+33612345678",
      "commentaire": null,
      "created_at": "2025-12-01T10:00:00Z"
    }
  ],
  "pagination": {
    "total": 100,
    "per_page": 15,
    "current_page": 1
  }
}
```

**Create Pilgrim** - `POST /pilgrims`
```bash
curl -X POST -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "type_pilgrim": "Nouveau",
    "sexe": "Homme",
    "nom_francais": "Dupont",
    "prenom_francais": "Ahmed",
    "date_naissance": "1990-05-15",
    "ville": "Paris",
    "tel_1": "+33612345678"
  }' \
  http://localhost:8000/api/v1/pilgrims
```

**Get Pilgrim** - `GET /pilgrims/{id}`
```bash
curl -H "Authorization: Bearer {token}" \
  http://localhost:8000/api/v1/pilgrims/1
```

**Update Pilgrim** - `PUT /pilgrims/{id}`
```bash
curl -X PUT -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"ville": "Lyon"}' \
  http://localhost:8000/api/v1/pilgrims/1
```

**Delete Pilgrim** - `DELETE /pilgrims/{id}`
```bash
curl -X DELETE -H "Authorization: Bearer {token}" \
  http://localhost:8000/api/v1/pilgrims/1
```

#### Reservations

**List Reservations** - `GET /reservations`
```bash
curl -H "Authorization: Bearer {token}" \
  "http://localhost:8000/api/v1/reservations?pilgrim_id=1&package_id=2"
```

**Create Reservation** - `POST /reservations`
```bash
curl -X POST -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "pilgrim_id": 1,
    "package_id": 1,
    "room_id": 5,
    "total_prix": 2500.00,
    "montant_paye": 500.00,
    "selectionne": false
  }' \
  http://localhost:8000/api/v1/reservations
```

**Get Reservation** - `GET /reservations/{id}`
**Update Reservation** - `PUT /reservations/{id}`
**Delete Reservation** - `DELETE /reservations/{id}`

#### Events (Public)

**List Events** - `GET /events`
```bash
curl http://localhost:8000/api/v1/events?search=Hajj2025
```

**Get Event** - `GET /events/{id}`

#### Packages (Public)

**List Packages** - `GET /packages`
```bash
curl http://localhost:8000/api/v1/packages?search=Umrah
```

**Get Package** - `GET /packages/{id}`

## 📁 Project Structure

```
backend/
├── app/
│   ├── Filament/
│   │   └── Resources/          # Filament admin resources
│   │       ├── PilgrimResource.php
│   │       ├── PackageResource.php
│   │       ├── ReservationResource.php
│   │       ├── EventResource.php
│   │       ├── HotelResource.php
│   │       ├── RoomResource.php
│   │       ├── TransportResource.php
│   │       └── AgentResource.php
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── API/            # API controllers
│   │   │       ├── PilgrimController.php
│   │   │       ├── ReservationController.php
│   │   │       ├── PackageController.php
│   │   │       └── EventController.php
│   │   ├── Requests/           # Form validation
│   │   │   ├── StorePilgrimRequest.php
│   │   │   └── StoreReservationRequest.php
│   │   └── Resources/          # API resources
│   │       ├── PilgrimResource.php
│   │       ├── ReservationResource.php
│   │       ├── PackageResource.php
│   │       ├── EventResource.php
│   │       ├── HotelResource.php
│   │       ├── RoomResource.php
│   │       └── AgentResource.php
│   └── Models/                 # Eloquent models
│       ├── Pilgrim.php
│       ├── PassportInfo.php
│       ├── Agent.php
│       ├── Event.php
│       ├── Package.php
│       ├── Hotel.php
│       ├── Room.php
│       ├── Reservation.php
│       ├── Transport.php
│       ├── Alert.php
│       ├── PackageHotel.php
│       ├── PackageTransport.php
│       └── Relationship.php
├── database/
│   ├── migrations/             # 13 database migrations
│   ├── factories/
│   └── seeders/
├── routes/
│   ├── api.php                 # API routes
│   └── web.php                 # Web routes
└── config/
    └── app.php, auth.php, etc.
```

## 🔐 Authentication

### Generating Tokens (Sanctum)

```php
$token = $user->createToken('api-token')->plainTextToken;
// Response: token string
```

### Using Tokens in Requests

```bash
curl -H "Authorization: Bearer {token}" \
  http://localhost:8000/api/v1/pilgrims
```

## 🧪 Testing

### Running Tests

```bash
php artisan test
```

### Creating Test Data

```bash
php artisan tinker
```

```php
// Create a pilgrim
\App\Models\Pilgrim::factory()->create([
    'nom_francais' => 'Dupont',
    'prenom_francais' => 'Ahmed'
]);

// Create an agent
\App\Models\Agent::create([
    'nom' => 'Ahmed Travel Agency',
    'telephone' => '+212612345678'
]);

// Create an event
\App\Models\Event::create([
    'code' => 'UMRAH2025',
    'depart_date' => '2025-05-01',
    'return_date' => '2025-05-20',
    'depart_city' => 'Paris',
    'destinations' => 'Mecca, Medina'
]);
```

## 📊 Performance & Optimization

### Enabled Features

- ✅ Eloquent Eager Loading (via relationships)
- ✅ API Resource Pagination (15 per page default)
- ✅ Query Filtering & Search
- ✅ Soft Deletes for data safety
- ✅ Fillable model protection

### Future Optimizations

- [ ] Redis caching for frequently accessed data
- [ ] Query optimization with indexes
- [ ] API rate limiting (Sanctum middleware)
- [ ] Full-text search on pilgrim/package names

## 🚢 Deployment

### Production Build

```bash
# Install production dependencies
composer install --no-dev --optimize-autoloader

# Migrate database
php artisan migrate --force

# Cache configuration
php artisan config:cache
php artisan route:cache
```

### Environment Variables (Production)

```env
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=mysql
DB_HOST=your-db-host
DB_USERNAME=your-db-user
DB_PASSWORD=your-db-password
SANCTUM_STATEFUL_DOMAINS=yourdomain.com
SESSION_DOMAIN=yourdomain.com
```

## 📝 Models & Relationships

### Pilgrim Model

```php
// Relationships
$pilgrim->passportInfo();      // one-to-one
$pilgrim->reservations();      // one-to-many
$pilgrim->alerts();            // one-to-many
$pilgrim->relationshipsAsA();  // one-to-many
$pilgrim->relationshipsAsB();  // one-to-many
```

### Package Model

```php
// Relationships
$package->agent();             // belongs-to
$package->event();             // belongs-to
$package->reservations();      // one-to-many
$package->packageHotels();     // one-to-many
$package->packageTransports(); // one-to-many
```

### Reservation Model

```php
// Relationships
$reservation->pilgrim();       // belongs-to
$reservation->package();       // belongs-to
$reservation->room();          // belongs-to

// Accessors
$reservation->remaining_balance; // total_prix - montant_paye
```

## 🛠️ Maintenance

### Database Backup

```bash
php artisan backup:run
```

### Clear Cache

```bash
php artisan cache:clear
php artisan view:clear
php artisan route:clear
php artisan config:clear
```

### Queue Workers (if using jobs)

```bash
php artisan queue:work
```

## 📞 Support & Documentation

- **Laravel Docs:** https://laravel.com/docs
- **Filament Docs:** https://filamentphp.com/docs
- **Sanctum Docs:** https://laravel.com/docs/sanctum

## 📄 License

Proprietary - All rights reserved

## 👨‍💻 Development Team

Built for $85,000 professional deployment with:
- ✅ Complete MVC architecture
- ✅ Filament admin panel
- ✅ RESTful API with Sanctum auth
- ✅ 13 database migrations
- ✅ 13 Eloquent models
- ✅ 8 Filament resources
- ✅ 7 API resources
- ✅ Production-ready code

---

**Created:** December 1, 2025
**Status:** Ready for Production
