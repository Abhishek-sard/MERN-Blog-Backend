# MERN Blog Backend

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`.
2. `npm install`
3. `npm run dev` (nodemon) or `npm start`

## API endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/posts
- POST /api/posts (auth)
- GET /api/posts/:id
- PUT /api/posts/:id (auth & owner)
- DELETE /api/posts/:id (auth & owner/admin)
- POST /api/:postId/comments (auth)
- DELETE /api/comments/:id (auth & owner/admin)
- GET /api/users/profile (auth)



npm install express mongoose bcryptjs jsonwebtoken dotenv cors
npm install nodemon --save-dev



