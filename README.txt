HVAC MANAGER - PWA MVP

What is included:
- iPhone-friendly responsive interface
- Vietnamese / English toggle
- Demo equipment list (AHU, Chiller, PAC, FFU)
- Add equipment and record maintenance/repair history
- Status dashboard and CSV export
- Local browser storage and basic offline caching

Important limitations:
- This is a front-end prototype. Data is stored only in the current browser/device.
- Admin/technician authentication and multi-user cloud synchronization are NOT connected.
- QR camera scanning and QR label generation are NOT implemented yet; equipment code is used as a lookup identifier in this MVP.
- Do not use this prototype as the official maintenance record until a secure backend, authentication, backup and permissions are configured.

Install on iPhone:
1. Host the contents of this folder on an HTTPS web host.
2. Open the hosted URL in Safari on iPhone.
3. Tap Share -> Add to Home Screen.
4. Launch from the new home-screen icon.

Next production step:
Connect a backend (e.g. Supabase) with tables for plants, users, assets, maintenance_logs and role-based access (admin / technician). Then add camera QR scanning, audit history, file/photo uploads and automated backups.
