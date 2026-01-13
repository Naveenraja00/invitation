# ⚡ Quick Reference Card

## 🚀 Getting Started (30 seconds)

### 1. Start the Server
```powershell
cd backend
node dist/app.js
```
Server runs on: **http://localhost:4000**

### 2. Open Admin Panel
- File: **admin.html**
- Login: `admin@example.com` / `admin123`

### 3. View Invitation
- File: **index.html**
- Auto-fetches settings from API

---

## 📋 Quick Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/api/health` | No | Server status |
| GET | `/api/settings` | No | Get all settings |
| POST | `/api/auth/login` | No | Admin login |
| POST | `/api/settings` | Yes | Save settings |

---

## 🔑 Admin Credentials

```
Email:    admin@example.com
Password: admin123
```

---

## 📝 Editable Fields

- Groom name
- Bride name
- Wedding title
- Date & time
- Event heading
- Wedding venue
- Reception venue
- Love story
- Message to guests
- Background music URL
- Color theme

---

## 🧪 Quick Test

Run this to verify everything works:
```powershell
.\test-api-simple.ps1
```

Expected output:
```
Testing API...
1. Health check...
Status: OK
2. Getting settings...
Groom: L.Thillainath
Bride: P.Rameela
3. Admin login...
User: Admin
All tests passed!
```

---

## 🎯 Workflow

```
admin.html → login → edit → save → index.html updates
```

1. Open admin.html in browser
2. Login with credentials above
3. Fill in wedding details
4. Click Save
5. Refresh index.html to see changes

---

## 📂 Key Files

| File | What's Inside |
|------|---------------|
| `admin.html` | Admin dashboard |
| `index.html` | Invitation page |
| `backend/data.json` | Settings storage |
| `backend/src/app.ts` | Express server |
| `README_FINAL.md` | Full documentation |
| `ADMIN_GUIDE.md` | Admin user guide |

---

## 🆘 Troubleshooting

**Server won't start?**
```powershell
cd backend
npm install
npm run build
node dist/app.js
```

**Admin page blank?**
- Check browser console (F12)
- Verify server is running
- Try hard refresh (Ctrl+Shift+R)

**Settings not showing?**
- Reload index.html manually
- Clear browser cache
- Check network tab in F12

---

## 💾 How Changes are Saved

```
Admin fills form
    ↓
Clicks "Save Settings"
    ↓
POST to /api/settings (with JWT token)
    ↓
Backend saves to data.json
    ↓
Invitation page fetches new data
    ↓
Frontend updates automatically
```

---

## 🔐 Security Notes

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens expire after 7 days
- ✅ Only admins can edit settings
- ✅ Settings are public-readable
- ✅ CORS enabled for local testing

---

## 📞 Common Tasks

**Change admin password?**
Edit `ADMIN_PASSWORD` in `.env`, restart server

**Change API port?**
Edit `PORT` in `.env`, restart server

**Add new setting field?**
1. Add input to admin.html form
2. Add to settings object in save function
3. Add `data-setting="invitation.fieldname"` to index.html

**Backup settings?**
Copy `backend/data.json` to safe location

---

## 🎊 You're All Set!

Your invitation system is ready to use. Go to `admin.html` and start editing!

For detailed info, see:
- 📖 README_FINAL.md (complete guide)
- 👤 ADMIN_GUIDE.md (admin instructions)
- ⚙️ SETUP_COMPLETE.md (technical details)
