# SAI UNIVERSITY
## School of Computing and Data Science
### B.Tech Computer Science — Academic Year 2026–2027
### Web Technology and Internet Programming — Individual Project

# Campus Lost and Found Portal

**Student name:** [Your name]  
**Register number:** [Your register number]  
**Faculty:** [Faculty name]  
**Submission date:** [Date]

> IMPORTANT: Transfer this content into the prescribed Sai University project-report format. This is a content template, not a claim that it matches the official formatting template.

## Abstract
The Campus Lost and Found Portal is a responsive full-stack web application intended to help university students report lost or found belongings, search campus listings and submit recovery claims. The system uses a JavaScript frontend, Node.js/Express REST API and MongoDB persistence. Authentication and role-based authorization protect user and administrator operations.

## Syllabus mapping
- Unit 1: HTML5 structure, semantic elements, forms and validation.
- Unit 2: CSS layout/responsiveness, ES6, DOM and event handling.
- Unit 3: asynchronous JavaScript using Promises, async/await and Fetch API.
- Unit 4: Node.js, Express, middleware, sessions/cookies, MongoDB CRUD, authentication and authorization.
- Unit 5: JSON, REST methods, Postman and cloud deployment.

## 1. Introduction and problem statement
[Describe the current campus lost-property process and the problem being addressed.]

## 2. Objectives
- Provide a central portal for lost and found reports.
- Enable keyword and category/location search.
- Allow authenticated users to submit and manage listings.
- Support claims and owner/admin review.
- Provide dashboards for students and administrators.

## 3. System requirements
**Functional:** registration/login, listings, search/filter, claims, user dashboard, admin dashboard.  
**Non-functional:** responsive UI, validation, persistent storage, secure password hashing, access control, error handling.

## 4. Technology stack
HTML5, CSS3, JavaScript ES6, Node.js, Express.js, MongoDB/Mongoose, express-session with HttpOnly cookies, bcrypt, Multer, Postman and Git/GitHub.

## 5. System design
[Insert architecture diagram and explain browser → REST API → MongoDB. Add use-case diagram, data-flow diagram and screenshots.]

### Main data entities
- User: name, email, password hash, role.
- Item: title, type, category, description, location, date, image, status, owner.
- Claim: item, claimant, message, status, reviewer and review timestamp.

## 6. Implementation
[Explain frontend modules, Express middleware, REST routes, Mongoose schemas, authentication, authorization, image upload and error handling. Include selected code snippets written and understood by you.]

## 7. Additional feature
**Date-based sorting:** users can choose newest-first or oldest-first listing order. Explain implementation and demonstrate with screenshots. [If you implement another approved feature, describe it here.]

## 8. Testing
Include the Postman collection and evidence for at least eight cases. Suggested cases:
1. Health endpoint returns 200.
2. Valid registration returns 201.
3. Missing registration fields return 400.
4. Valid login creates a server-side session and returns an HttpOnly session cookie.
5. Invalid credentials return 401.
6. Public item list and item-by-ID retrieval work.
7. Authenticated item creation and update work.
8. Unauthenticated item creation returns 401.
9. Claim submission works and duplicate claim is rejected.
10. Owner/admin can review a claim; unauthorized reviewer is rejected.

| Test ID | Endpoint / action | Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-01 | [Fill] | [Fill] | [Fill] | [Fill] | [Pass/Fail] |

## 9. Database and sample data
[Add MongoDB screenshots, collection counts, sample documents and relationship explanation. Include at least 10 sample item records.]

## 10. Screenshots
[Insert genuine screenshots of home, filters, report form, login, user dashboard, claim review and admin dashboard.]

## 11. Deployment
**GitHub URL:** [Insert]  
**Application URL:** [Insert]  
**Database hosting:** [Insert provider]  
[Explain deployment configuration and environment variables. Never include secrets.]

## 12. Results and discussion
[Summarize verified outcomes, limitations and any issues discovered during testing.]

## 13. Conclusion and future enhancements
[Conclude based on your own testing. Possible enhancements: email notifications, duplicate similarity detection, campus map, secure cookie sessions, image object storage and analytics.]

## 14. References
- MDN Web Docs — https://developer.mozilla.org/
- Node.js Documentation — https://nodejs.org/docs/
- Express Documentation — https://expressjs.com/
- MongoDB Manual — https://www.mongodb.com/docs/
- Mongoose Documentation — https://mongoosejs.com/docs/
- Postman Learning Center — https://learning.postman.com/

## 15. AI-use disclosure
[Accurately disclose whether and how AI tools assisted with planning, scaffolding, debugging, documentation or testing. Follow the instructor's specific disclosure policy. You are responsible for verifying, understanding and being able to explain every submitted component.]
