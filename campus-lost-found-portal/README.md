# CampusFind — Campus Lost and Found Portal

A full-stack individual project starter for Sai University, B.Tech Computer Science, Web Technology and Internet Programming (2026–2027).

## Features
- Responsive HTML5/CSS3/ES6 JavaScript interface using DOM manipulation and Fetch API
- Registration, login, logout and MongoDB-backed session/cookie authentication
- Lost/found listings with optional image uploads
- Search, category/location filters and date sorting (**additional feature**)
- Claim submission and owner review (approve/reject)
- Student dashboard and admin dashboard/statistics
- MongoDB persistence, CRUD operations, validation, authorization and API error handling
- 10 sample records and a Postman collection

See `docs/SYLLABUS_MAPPING.md` for the file-by-file mapping and the deliberate technology scope.

## Syllabus alignment
- **Unit 1:** HTML5 document structure, semantic elements, forms and validation; HTTP request/response fundamentals.
- **Unit 2:** CSS selectors, Flexbox/Grid, responsive media queries, ES6 JavaScript, DOM manipulation and event handling.
- **Unit 3:** async/await, Promises and Fetch API. The app is a lightweight single-page interface; a front-end framework or module bundler is not required.
- **Unit 4:** Node.js, Express routing/middleware, MongoDB connectivity, CRUD, session/cookie authentication, authorization and REST APIs.
- **Unit 5:** JSON, REST methods, Postman testing, and cloud deployment guidance.

The project also includes `robots.txt` and `sitemap.xml` for the Unit 1 SEO basics. Update the sitemap host to your final deployed domain before publishing.

## Requirements
- Node.js 18+ and npm
- MongoDB Community Server or MongoDB Atlas database
- Postman (for API testing)

## Run locally
1. Extract the ZIP and open the project folder in a terminal.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure `MONGODB_URI` and a long random `SESSION_SECRET`.
4. Start MongoDB locally, or use your Atlas connection string.
5. Seed the administrator, demo student and 10 example listings:
   ```bash
   npm run seed
   ```
6. Start the application:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5000`.

### Demo accounts
- Student: `student@saiuniversity.edu.in` / `Student123!`
- Admin: `admin@saiuniversity.edu.in` / the `ADMIN_PASSWORD` value in your `.env` (default shown in `.env.example`).

**Change both demo passwords and the session secret before deployment.** Never commit `.env`.

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | User | Current user |
| POST | `/api/auth/logout` | User | Destroy session and clear cookie |
| GET | `/api/items` | Public | Search/filter listings |
| GET | `/api/items/:id` | Public | Retrieve listing |
| POST | `/api/items` | User | Create listing (multipart form) |
| GET | `/api/items/mine` | User | My listings |
| PATCH | `/api/items/:id` | Owner/Admin | Update listing |
| DELETE | `/api/items/:id` | Owner/Admin | Delete listing |
| POST | `/api/claims` | User | Submit claim |
| GET | `/api/claims/mine` | User | My claims |
| GET | `/api/claims/received` | User | Claims on my listings |
| PATCH | `/api/claims/:id/review` | Owner/Admin | Approve/reject claim |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |
| GET | `/api/admin/claims` | Admin | All claims |
| GET | `/api/admin/users` | Admin | List users |

For protected requests, log in first. The server sets an HttpOnly session cookie, and the browser/Postman cookie jar sends it automatically. No bearer token is required.

## Postman testing
Import `postman/CampusFind.postman_collection.json`. Set the collection variables. Log in as demo student and admin in the same Postman session to obtain cookies, then test the protected endpoints. The collection includes at least 8 cases covering health, registration, invalid input, login, failed login, item retrieval, creation, unauthorized access, update, claim submission and admin statistics. Capture screenshots of successful and rejected responses for your submission.

## Deployment outline
1. Create a MongoDB Atlas database and allow only the deployment provider's required network access.
2. Deploy this repository to an instructor-approved Node hosting platform (for example Render or Railway).
3. Set the environment variables from `.env.example` in the provider dashboard, including `MONGODB_URI`, `SESSION_SECRET`, `NODE_ENV=production`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
4. Ensure persistent storage is configured for `/uploads`, or replace local Multer storage with an object-storage provider for production.
5. Run `npm run seed` once against the production database (prefer a one-off shell/console).
6. Verify `/api/health`, authentication, listing creation, image upload and claims on the deployed URL.

## Security notes / production checklist
- Authentication uses an HttpOnly session cookie stored by the browser and session records stored in MongoDB. In production, use HTTPS so the Secure cookie flag is enabled, rotate the session secret, and review CSRF protections.
- Add email verification, password reset, moderation/reporting and audit logs before real campus-wide use.
- Configure rate limits, HTTPS, database backups and persistent/object storage.
- Validate uploaded image content server-side (MIME checks alone are not sufficient for hostile uploads).
- Add pagination and stronger duplicate-detection logic if scaling beyond the project demo.
- Do not use real student personal data in demo records.

## Project report
See `docs/PROJECT_REPORT_TEMPLATE.md`. Replace prompts with your own implementation details, original screenshots, deployment URL, test evidence, and university-prescribed formatting. The included project must be understood, tested and customized by the individual student. Disclose AI assistance in accordance with the course rules.
