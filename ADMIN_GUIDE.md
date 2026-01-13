# Admin Dashboard User Guide

## 🎯 Quick Start

### 1. **Open the Admin Panel**
Open `admin.html` in your web browser:
```
file:///path/to/admin.html
```

Or if hosting locally, visit:
```
http://localhost:8080/admin.html
```

### 2. **Login**
Use these credentials:
- **Email**: `admin@example.com`
- **Password**: `admin123`

### 3. **Edit Invitation Details**
Fill in the form with:
- **Couple Names**: Groom and Bride
- **Wedding Title**: How you want to display the couple (e.g., "John & Jane")
- **Date & Time**: When the wedding takes place
- **Event Heading**: A tagline or theme
- **Venues**: Reception and ceremony locations
- **Love Story**: Your couple's story
- **Special Message**: Any note to guests
- **Music & Theme**: Background music URL and color theme

### 4. **Save**
Click the **💾 Save Settings** button. The changes will appear on the invitation page instantly.

---

## 🌐 How It Works

```
┌─────────────────┐
│   admin.html    │
│  (This page)    │
└────────┬────────┘
         │ User fills form
         ▼
   Login with JWT
         │
         ▼
  POST /api/settings
         │
         ▼
┌─────────────────────┐
│  Backend Server     │
│  (port 4000)        │
└────────┬────────────┘
         │ Saves to data.json
         ▼
┌─────────────────────┐
│   index.html        │
│  (Invitation page)  │
│  Fetches settings   │
└─────────────────────┘
```

---

## 📝 Field Reference

### 👫 Couple Information
- **Groom Name**: First name or full name (e.g., "L.Thillainath")
- **Bride Name**: First name or full name (e.g., "P.Rameela")
- **Wedding Title**: Couple display name (e.g., "L.Thillainath & P.Rameela")

### 📅 Event Details
- **Date & Time**: Wedding ceremony start (e.g., "2026-01-28 09:00")
- **Event Heading**: Page header text (e.g., "Wedding Celebration")

### 📍 Venues
- **Wedding Venue**: Ceremony location with full address
- **Reception Venue**: Party location with full address

### ✨ Additional Content
- **Love Story**: Write your couple's story (displayed on the invitation)
- **Special Message**: Welcome message or notes to guests
- **Music URL**: Link to background music (optional)
- **Color Theme**: Color scheme name (e.g., "gold", "purple", "rose")

---

## 💾 Data Storage

- Settings are saved to `backend/data.json`
- Changes persist across server restarts
- All previous values are retained
- Fields can be updated independently

---

## 🔐 Security

- Admin panel requires login
- JWT tokens expire after 7 days
- Token is stored in browser's local storage
- Logout clears all session data
- Passwords are hashed with bcrypt

---

## ⚡ Tips & Tricks

### Auto-refresh
The invitation page doesn't automatically refresh. After saving:
- Reload `index.html` manually, OR
- The next time someone visits the invitation page

### Formatting Text
On the invitation page, you can use WhatsApp-style formatting:
- `*bold*` → **bold**
- `_italic_` → *italic*
- `~strikethrough~` → ~~strikethrough~~
- `` `code` `` → `code`

### Reset Form
Click the **↻** button to reload the original values from the server without saving.

### Change Password
Contact the server administrator to change your password.

---

## 🆘 Troubleshooting

### "Cannot connect to server"
- Check that `backend/` server is running (`node dist/app.js`)
- Verify server is on port 4000
- Check your internet connection

### "Login failed"
- Verify email and password are correct
- Check that the backend server is running
- Clear browser cookies and try again

### "Settings not saving"
- Check browser console for errors (F12)
- Verify admin token hasn't expired
- Try logging out and back in

### Changes not showing on invitation page
- Refresh the invitation page manually
- Hard refresh (Ctrl+Shift+R on Windows)
- Clear browser cache

---

## 🎨 Customization

To add new fields to edit:

1. **In `admin.html`**:
   - Add a new form input/textarea
   - Use an `id` matching the setting name (e.g., `id="newField"`)

2. **In the save function**:
   - Add the field to the `settings.invitation` object

3. **In `index.html`**:
   - Add `data-setting="invitation.newField"` to any element
   - The settings script auto-populates it

---

## 📧 API Details (Advanced)

### Login Endpoint
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}

Response:
{
  "data": {
    "user": {id, name, email},
    "token": "jwt_token"
  },
  "error": null
}
```

### Save Settings Endpoint
```
POST /api/settings
Authorization: Bearer <token>
Content-Type: application/json

{
  "key": "invitation",
  "value": {
    "groom": "...",
    "bride": "...",
    ...
  }
}

Response:
{
  "data": {...saved settings...},
  "error": null
}
```

---

## ❓ FAQ

**Q: Can I change the admin password?**
A: Edit `ADMIN_PASSWORD` in `backend/.env` and restart the server.

**Q: How do I add more admins?**
A: Create new users with POST `/api/auth/register` and manually set their role to 'admin' in the database.

**Q: Can guests edit settings?**
A: No. Only users with admin role can save settings. Guests can only view.

**Q: How do I host this online?**
A: Deploy the `backend/` folder to a server and set `BASE_URL` in the admin panel configuration. Update `data-url` in `index.html` to point to your server.

**Q: Can I have custom themes?**
A: Yes. Edit the CSS in `index.html` to add new theme colors, then specify them in the theme field.

---

## 🎊 Enjoy!

Your invitation system is ready to use. Edit, save, and share your wedding details dynamically with your guests!
