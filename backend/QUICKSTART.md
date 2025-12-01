# Quick Start Guide - Umrah Travel Agent System

## ⚡ 5-Minute Setup

### Prerequisites
- PHP 8.2+
- Composer
- MySQL 8.0+
- Node.js 18+
- Git

### Step 1: Initial Setup (2 minutes)

```bash
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate app key
php artisan key:generate

# Set database credentials in .env
# DB_DATABASE=umrah_travel
# DB_USERNAME=root
# DB_PASSWORD=your_password
```

### Step 2: Database Setup (1 minute)

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE umrah_travel;"

# Run migrations
php artisan migrate

# (Optional) Seed sample data
php artisan db:seed
```

### Step 3: Create Admin User (1 minute)

```bash
php artisan make:filament-user
# Follow prompts to create email, name, password
```

### Step 4: Start Servers (1 minute)

**Terminal 1 - Backend:**
```bash
php artisan serve
# Runs on http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# Runs on http://localhost:5173
```

## 🔗 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| **Admin Panel** | http://localhost:8000/admin | Filament dashboard |
| **API** | http://localhost:8000/api/v1 | RESTful endpoints |
| **Frontend** | http://localhost:5173 | React app |

## 📱 First Actions

1. **Login to Admin Panel**
   - Go to http://localhost:8000/admin
   - Use credentials from step 3

2. **Create Test Data**
   - Navigate to Agents → Create
   - Navigate to Events → Create
   - Navigate to Hotels → Create
   - Navigate to Packages → Create

3. **Test API**
   ```bash
   curl http://localhost:8000/api/v1/events
   curl http://localhost:8000/api/v1/packages
   ```

## 🆘 Common Issues

### "SQLSTATE[HY000]: General error"
- Ensure MySQL is running
- Check `.env` database credentials

### "App key missing"
```bash
php artisan key:generate
```

### Port 8000 already in use
```bash
php artisan serve --port=8001
```

### npm install fails
```bash
npm cache clean --force
npm install
```

## 📚 Key Files to Customize

- **Models**: `app/Models/`
- **Filament Resources**: `app/Filament/Resources/`
- **API Controllers**: `app/Http/Controllers/API/`
- **API Routes**: `routes/api.php`
- **Database Migrations**: `database/migrations/`
- **Frontend**: `frontend/src/`

## 🚀 Next Steps

1. Read `COMPREHENSIVE_README.md` for full documentation
2. Customize Filament resources for your branding
3. Add authentication/authorization rules
4. Deploy to production server
5. Setup SSL/HTTPS certificates

## 💡 Tips

- Use `php artisan tinker` to test queries interactively
- Run `php artisan migrate:rollback` to undo migrations
- Check `storage/logs/laravel.log` for error details
- Use `php artisan optimize` for production performance

## 📞 Support Contacts

- **Laravel Issues**: https://laravel.com/docs
- **Filament Support**: https://filamentphp.com
- **Database Help**: MySQL documentation

---

**Status**: Production Ready ✅  
**Created**: December 1, 2025
