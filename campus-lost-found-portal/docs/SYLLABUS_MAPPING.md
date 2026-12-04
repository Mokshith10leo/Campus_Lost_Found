# Course syllabus mapping — CampusFind

This project is intentionally built with the technologies and programming concepts in the Web Technology and Internet Programming syllabus. It does not require React, Vue, Angular, TypeScript, Next.js, or another framework outside the syllabus.

| Unit | Syllabus concepts used | Project files / evidence |
|---|---|---|
| 1 | HTML5 structure, semantic elements, forms, validation, meta description, SEO basics, robots.txt, XML sitemap, accessibility | `public/index.html`, `public/robots.txt`, `public/sitemap.xml` |
| 2 | CSS selectors, box model, Flexbox/Grid, responsive media queries, ES6 variables/functions/arrays/objects, DOM manipulation, event handling | `public/styles.css`, `public/app.js` |
| 3 | Promises, async/await, Fetch API, single-page interface concepts | `public/app.js` |
| 4 | Node.js, Express, routing, middleware, session/cookie management, MongoDB connectivity, CRUD, authentication, authorization, REST APIs | `server.js`, `src/middleware/`, `src/models/`, `src/routes/` |
| 5 | JSON, REST methods, Postman API testing, cloud deployment | `src/routes/`, `postman/CampusFind.postman_collection.json`, `README.md` |

## Deliberate scope choices

- The interface is plain HTML/CSS/ES6 JavaScript; no front-end framework is needed.
- Authentication uses server-side sessions stored in MongoDB and an HttpOnly cookie, matching the syllabus topic on sessions and cookies.
- API payloads use JSON; image uploads use multipart form data.
- The extra project feature is newest/oldest date sorting, implemented through the UI and database query.
- Tawk.to can be connected if the instructor specifically requires a chatbot demonstration. A real property/widget ID must be supplied by the project owner; no fake integration key is included.
- The included Postman collection is for API testing. Run the requests and record actual response screenshots before submitting.
