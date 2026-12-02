# Contact form → Google Sheet

1. Create a new Google Sheet (e.g. "Idris Chemon – Website Messages").
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste all of `Code.gs`. Save.
3. **Deploy → New deployment** → gear icon → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, allow the permissions (Advanced → Go to project → Allow).
4. Copy the **Web app URL** (ends with `/exec`).
5. In the website folder, open `.env` and set:
   ```
   VITE_SHEET_URL=https://script.google.com/macros/s/XXXX/exec
   ```
6. Restart `npm run dev` (Vite reads `.env` only on start).

A **Messages** tab is created automatically on the first submission with columns:
Date & Time · Name · Mobile · Subject · Message · Language · Status.

Use the **Status** column (New / Replied / Done) to track follow-ups.

If you edit `Code.gs` later: **Deploy → Manage deployments → Edit → Version: New version → Deploy** (the URL stays the same).
