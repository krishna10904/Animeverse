# AnimeVerse (MERN + Socket.io)

Anime site with a GitHub-style welcome page, **Login / Sign up / Continue as guest**, a cursor-following
anime character, an English / 日本語 switch, and a real-time backend.

## Run it
MongoDB is needed for accounts, comments and trending (guests can still browse without it).

```bash
npm run install-all
cp server/.env.example server/.env      # Windows: copy server\.env.example server\.env
npm run dev
```
Open http://localhost:5173

## Pages
| URL | What |
|---|---|
| `/welcome` | landing page: email sign-up, **Continue as guest**, character that follows your cursor |
| `/login`, `/signup` | forms; the character closes its eyes while you type a password |
| `/` | the anime app (logged-in users **and** guests) |

Guests can browse, search, switch language and read comments. Commenting and the watchlist ask them to log in.

## Backend structure (each concern in its own folder)
```
server/
  server.js            starts HTTP + Socket.io + MongoDB + release poller
  app.js               Express app (middleware + routes + static site)
  config/              env.js (all settings), db.js (MongoDB connection)
  models/              User, Comment, Anime
  validators/          auth.validator.js  (checks request bodies)
  routes/              auth / anime / comment / watchlist routes (URLs only)
  controllers/         auth / anime / comment / watchlist / dev (request -> response)
  services/            auth, token (JWT), jikan (anime API + cache), trending, releasePoller
  middleware/          auth (JWT), db (needs MongoDB), error (JSON errors)
  sockets/             index.js (connection + auth), rooms.handler.js (watching / typing)
  utils/               ApiError, asyncHandler
```
Flow of one request: `routes -> middleware -> controller -> service -> model`.

## Frontend structure
```
client/src/
  api/          http.js + auth / anime / comment / watchlist API files
  socket/       the one shared Socket.io connection
  context/      AuthContext (user, guest, login...), LangContext (EN/JA)
  routes/       guards.jsx (who may see which page)
  pages/        WelcomePage, LoginPage, SignupPage, HomePage
  components/
    auth/       AuthHeader, AuthLayout
    character/  Character (SVG), ImageCharacter, CharacterStage, characters.js
  hooks/        useCursorLook (cursor position -> -1..1)
  i18n/         all English + Japanese text
  styles/       app.css (dark app), auth.css (light pages)
```

## REST API
```
POST   /api/auth/register  {username,email,password}     POST /api/auth/login  {email,password}
GET    /api/auth/me
GET    /api/anime/latest | /top | /search?q= | /trending/now | /:id
GET    /api/anime/:id/comments            POST (login)   DELETE /:commentId (login)
GET    /api/watchlist (login)             POST|DELETE /api/watchlist/:malId (login)
GET    /api/health        GET /api/dev/simulate-release (dev only)
```

## Socket events
```
client -> server : anime:join  anime:leave  typing
server -> client : online  viewers  typing  comment:new  comment:deleted
                   releases:update  trending:update  watchlist:update
```

## Characters
Kaze, Yoru and Hana are original characters drawn in code (`components/character/Character.jsx`).
Their pupils, head and hair follow your cursor. Click the character, or use the name chips, to switch.

To use **your own artwork** (for example fan art you have the rights to use):
1. Save a transparent PNG in `client/public/characters/`
2. Add a line in `client/src/components/character/characters.js`:
   `{ id: 'mine', name: 'My hero', type: 'image', src: '/characters/mine.png', accent: '#e8185b' }`
The picture then tilts in 3D toward the cursor.

## Production
```bash
npm run build && npm start     # API + sockets + site on http://localhost:5000
```
Set a strong `JWT_SECRET`, `NODE_ENV=production` and `CLIENT_ORIGIN`. Use a host with WebSocket support (Render, Railway, Fly.io).
