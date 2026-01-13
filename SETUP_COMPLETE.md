# 🎉 Invitation System - Setup Complete

## ✅ What's Been Completed

### 1. **Backend API Server** (Running on http://localhost:4000)
- ✅ **Server Status**: Active and responding to requests
- ✅ **Health Check**: `/api/health` - Returns `{ ok: true }`
- ✅ **Authentication**: JWT-based login with admin credentials
  - Email: `admin@example.com`
  - Password: `admin123`
- ✅ **Settings API**: Dynamic invitation content management
  - GET `/api/settings` - Fetch all settings (public)
  - POST `/api/settings` - Save settings (admin-only)

### 2. **Admin Dashboard** (`admin.html`)
A full-featured admin interface for managing invitation content:
- **Login Panel**: Email/password authentication
- **Settings Management**: 
  - Couple names (Groom, Bride)
  - Wedding title
  - Event date and time
  - Event heading
  - Venue information (Reception & Wedding)
  - Love story
  - Special messages
  - Background music URL
  - Color theme selection
- **Auto-update**: Saves settings to backend and reloads invitation page

### 3. **Frontend Integration** (`index.html`)
The invitation page dynamically loads and displays settings:
- ✅ **Couple Names**: Groom & Bride
- ✅ **Wedding Title**: Main couple title display
- ✅ **Wedding Date**: Countdown timer area
- ✅ **Event Heading**: Wedding Invitation text
- ✅ **Venue Information**: Reception and Wedding locations
- **How it works**: Settings script runs on page load, fetches `/api/settings`, and populates all `data-setting` attributes

### 4. **Data Persistence**
- Backend uses `lowdb` (JSON-based store) at `backend/data.json`
- Admin user seeded automatically: `admin@example.com` (id=1)
- Settings stored in database and survives server restarts

---

## 🚀 How to Use

### For Users (Viewing the Invitation)
1. Open `index.html` in a browser
2. Page automatically fetches current settings from the API
3. All content (names, dates, venues) displays dynamically

### For Admins (Managing Content)
1. Open `admin.html` in a browser
2. Click **Login** and use:
   - Email: `admin@example.com`
   - Password: `admin123`
3. Fill in invitation details in the form
4. Click **Save Settings**
5. Refreshed invitation page displays the new content

---

## 📡 API Endpoints Reference

### Authentication
```
POST /api/auth/login
Body: { "email": "admin@example.com", "password": "admin123" }
Response: { "data": { "user": {...}, "token": "jwt_token" }, "error": null }
```

### Settings (Public Read)
```
GET /api/settings
Response: { "data": { "invitation": { ... all settings ... } }, "error": null }
```

### Settings (Admin Write)
```
POST /api/settings
Headers: Authorization: Bearer <token>
Body: { "key": "invitation", "value": { ...settings object... } }
Response: { "data": { ...settings object... }, "error": null }
```

---

## 📂 Key Files

| File | Purpose |
|------|---------|
| `admin.html` | Admin dashboard for editing settings |
| `index.html` | Main invitation page (fetches settings automatically) |
| `backend/src/app.ts` | Express server setup |
| `backend/src/db.ts` | lowdb database wrapper |
| `backend/src/controllers/authController.ts` | Login/register logic |
| `backend/src/controllers/settingsController.ts` | Settings CRUD operations |
| `backend/data.json` | JSON data store (created automatically) |

---

## 🔧 Environment Variables

Located in `backend/.env`:
```env
PORT=4000
JWT_SECRET=your-secret-key
BASE_URL=http://localhost:4000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
ADMIN_NAME=Admin
DEFAULT_INVITATION={"bride":"P.Rameela","groom":"L.Thillainath",...}
```

---

## 🎨 Adding More Settings Fields

### In Admin Dashboard (`admin.html`)
1. Add a new form field (input or textarea)
2. Give it an `id` matching the setting key (e.g., `id="newField"`)
3. Add to the `settings` object in `handleSaveSettings()` function

### In Frontend (`index.html`)
1. Add `data-setting="invitation.newField"` attribute to any element
2. The settings script automatically populates it with the value from the API

---

## 🧪 Testing the System

### Quick Test - Fetch Settings
```powershell
Invoke-RestMethod -Uri "http://localhost:4000/api/settings"
```

### Full Test - Login and Save
```powershell
# 1. Login
$login = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/login" `
  -Method Post -ContentType "application/json" `
  -Body (ConvertTo-Json @{email="admin@example.com"; password="admin123"})
$token = $login.data.token

# 2. Save settings
Invoke-RestMethod -Uri "http://localhost:4000/api/settings" `
  -Method Post -ContentType "application/json" `
  -Headers @{Authorization="Bearer $token"} `
  -Body (ConvertTo-Json @{key="invitation"; value=@{bride="New Bride"; groom="New Groom"}})
```

---

## 🌐 Deployment

When deploying to production:
1. Set `BASE_URL` in `.env` to your domain (e.g., `https://api.yourdomain.com`)
2. Generate a secure `JWT_SECRET`
3. Change `ADMIN_PASSWORD` to something strong
4. Run `npm run build` to compile TypeScript
5. Use `node dist/app.js` to start the server

---

## 📝 Next Steps (Optional)

1. **Add more fields**: Love story, guest list, RSVP tracking
2. **Media uploads**: Allow admins to upload photos/videos
3. **Guest responses**: Track attendance confirmations
4. **Email notifications**: Send updates to guests
5. **Database migration**: Move from JSON to proper database (PostgreSQL/SQLite)

---

## 💬 Support

- Backend logs available in terminal when running `node dist/app.js`
- Check browser console for frontend errors
- API responses include `error: null` when successful

Happy wedding! 🎊
