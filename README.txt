BRITTO S — MECHANICAL DESIGN ENGINEER PORTFOLIO
================================================

WHAT THIS IS
------------
A responsive public portfolio website with an admin login/dashboard.
After setup, you add/edit/publish/delete projects through the dashboard.
You do not need to edit HTML/JavaScript when adding projects.

IMPORTANT HONEST LIMITATIONS
----------------------------
1. This is a static frontend plus Supabase cloud database/storage.
   It needs a Supabase project and a free static hosting account.
2. The browser viewer displays STL and GLB/GLTF. STEP/STP files can be
   uploaded and downloaded, but this starter version does NOT render STEP
   natively in the page. Convert STEP to GLB for interactive display, or
   integrate a dedicated STEP/OCCT viewer later.
3. Uploaded files are public because this is a public portfolio. Do not
   upload confidential employer/customer CAD files.
4. Supabase free-tier quotas and hosting provider limits can change. Large
   videos/CAD files may exceed free storage or bandwidth. Prefer YouTube
   embeds for videos and compress images/models.
5. This project has no automated backup. Export/download your project data
   and keep original media files safely.

A. CREATE SUPABASE BACKEND
--------------------------
1. Visit https://supabase.com/ and create a free account/project.
2. Choose a strong database password and save it securely.
3. In Supabase, open Authentication > Users > Add user.
   Create your admin email/password. Confirm the user if prompted.
4. Copy the user's UUID from the Users table.
5. Open SQL Editor > New query.
6. Open supabase-setup.sql in a text editor.
7. Replace every occurrence of ADMIN_USER_UUID with your admin user's UUID.
   Keep the single quotes around the UUID in the SQL.
8. Run the SQL script.
9. In Authentication > Settings, turn OFF / disable new user sign-ups.
   Only the admin account you created should exist.
10. In Project Settings > API (or Data API), copy:
    - Project URL
    - anon / publishable public key
    Do NOT copy or use the service_role / secret key in website files.

B. CONNECT THE WEBSITE TO SUPABASE
----------------------------------
1. Open js/config.js.
2. Replace:
   PASTE_YOUR_SUPABASE_PROJECT_URL_HERE
   with your Supabase Project URL.
3. Replace:
   PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE
   with the anon/publishable public key.
4. Save the file.

C. TEST LOCALLY
---------------
Do not simply double-click index.html (browser module imports may be blocked).
Use a local web server:
- Install Visual Studio Code and its "Live Server" extension, OR
- If Python is installed, open a terminal in this folder and run:
      python -m http.server 8000
  Then visit http://localhost:8000
5. Open login.html, sign in with the admin account.
6. Add a test project, upload an image and a small GLB/STL model.
7. Sign out and open index.html to confirm the public project is visible.

D. PUBLISH FREE ONLINE
----------------------
Suggested static hosting: Netlify (manual deploy) or Cloudflare Pages.
For a beginner, Netlify manual deploy is straightforward:
1. Visit https://app.netlify.com/drop
2. Drag the complete britto_engineering_portfolio folder (or a ZIP
   containing its contents) into the drop area.
3. Netlify gives you a public website URL.
4. Test the public URL, then open /login.html to access the admin panel.
5. If you change source files later (for example config.js), deploy the
   updated folder again. Normal project additions happen inside admin and
   do not require redeployment.

E. HOW TO ADD A PROJECT
-----------------------
1. Visit your public website URL + /login.html
2. Sign in with your admin email/password.
3. Select "New project".
4. Enter title, category, description, tools and year.
5. Select a cover image, extra gallery images if needed.
6. Add a YouTube/Vimeo URL or upload a small video.
7. Upload a STEP/STP, STL or GLB/GLTF file.
8. Tick "Publish this project".
9. Click "Save project".
The project will appear on the public home page. Use Edit to update it.
Uncheck Publish to keep it as a draft.

3D VIEWER NOTES
---------------
- GLB/GLTF: displayed in the embedded Three.js viewer.
- STL: displayed in the embedded Three.js viewer.
- STEP/STP: stored and downloadable, but not rendered by this starter's
  viewer. For browser interaction, export a copy from SOLIDWORKS/CATIA/
  Creo as GLB (recommended) or STL and upload that display copy as the
  model. Keep STEP as an optional download by extending the project fields,
  or upload it in a future additional-file field.
- eDrawings files are not supported by the included viewer.
- 3D models are publicly downloadable through their file URLs. Do not upload
  proprietary models unless you have permission.

SECURITY CHECKLIST
------------------
[ ] Replaced ADMIN_USER_UUID in all SQL policies before running SQL.
[ ] Disabled public sign-ups in Supabase Auth.
[ ] Used only the anon/publishable key in js/config.js.
[ ] Never put the service_role key in website code.
[ ] Used a strong, unique admin password.
[ ] Uploaded only files approved for public viewing.
[ ] Tested the website in a logged-out/private browser window.

TROUBLESHOOTING
---------------
"Supabase is not configured":
  Check js/config.js; ensure the URL and anon key are pasted correctly.

"Invalid login credentials":
  Confirm the admin user exists in Supabase Authentication > Users.
  Reset the password in Supabase if needed.

"new row violates row-level security":
  The ADMIN_USER_UUID in SQL does not match the admin user's UUID, or
  the SQL policies were not run correctly.

Images/model not uploading:
  Check that the storage bucket "portfolio-files" exists and that the
  admin storage policies were created. Check file size and allowed type.

Project does not show publicly:
  Ensure "Publish this project" is ticked. Check the browser console and
  Supabase table for an error.

No 3D display:
  GLB and STL are supported. STEP/STP are download-only in this version.
  Try exporting a GLB or STL display version from your CAD application.

PROJECT CONTENT
---------------
The profile text is based on the professional details supplied:
- EQUAD Engineering Services Pvt. Ltd. — Mechanical Designer
  June 2025–Present
- AMPA Orthodontics — CAD Engineer
  August 2019–May 2024
- SOLIDWORKS, CATIA V5, AutoCAD, Creo, Geomagic and ANSYS fundamentals

Review all wording and dates before publishing. Replace illustrative project
images with your own approved engineering work.