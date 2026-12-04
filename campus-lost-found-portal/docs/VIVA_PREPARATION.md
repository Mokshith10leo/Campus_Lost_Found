# Viva preparation — CampusFind

Be ready to explain and demonstrate these topics in your own words.

1. **Why Express?** It provides routing and middleware for building the REST API.
2. **Why MongoDB/Mongoose?** MongoDB stores document-shaped records; Mongoose adds schemas, validation and model operations.
3. **Authentication vs authorization:** authentication establishes identity; authorization checks what that identity may do.
4. **Session/cookie flow:** login validates a password hash, stores the user ID in a server-side session, and sends an HttpOnly session cookie. Protected middleware reads the session and loads the user.
5. **Password security:** bcrypt hashes passwords; plaintext passwords are never stored.
6. **CRUD:** create, read, update and delete item endpoints.
7. **Middleware:** shared request processing such as authentication, rate limiting, logging and error handling.
8. **Fetch and async/await:** the browser sends API requests and handles asynchronous responses.
9. **Claim workflow:** a user submits a claim; only the item owner or admin can approve/reject it.
10. **Additional feature:** date sorting is selected in the UI and applied by the API query sort.
11. **Validation:** required fields, allowed listing types, minimum claim message length and image file-size/type checks.
12. **Security limitations:** explain why session cookie and local disk uploads are teaching-demo choices, and what you would change for production.

Practice a live change, such as adding a new category or a filter, and test it through the browser and Postman. Do not memorize answers without understanding the source code.
