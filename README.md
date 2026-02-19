# Netflix Clone Pro

A full-stack Netflix-style movie streaming web application built with React, Node.js, Express, and PostgreSQL.

![Netflix Clone](https://i.imgur.com/your-screenshot.png)

## Features

- **Netflix-Style UI**: Dark theme with red accents, smooth animations, and responsive design
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Movie Discovery**: Browse trending, top-rated, popular, and upcoming movies
- **Hero Banner**: Dynamic featured movie with backdrop and details
- **Horizontal Scrolling**: Netflix-style movie rows with navigation arrows
- **Hover Effects**: Movie cards expand on hover showing details
- **Loading Skeletons**: Smooth loading experience
- **Protected Routes**: Secure access to movie content

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- React Router for navigation
- Axios for API requests

### Backend
- Node.js with Express
- PostgreSQL database (Aiven.io)
- JWT for authentication
- bcryptjs for password hashing
- TMDb API for movie data

## Project Structure

```
netflix-clone-pro/
├── server/                    # Backend
│   ├── config/
│   │   └── db.js             # Database connection
│   ├── middleware/
│   │   └── authMiddleware.js # JWT verification
│   ├── routes/
│   │   ├── auth.js           # Auth routes
│   │   └── movies.js         # Movie routes
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
│
├── client/                    # Frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # Auth context
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (Aiven.io account)
- TMDb API key (free)

## Setup Instructions

### 1. Get TMDb API Key

1. Go to [https://www.themoviedb.org](https://www.themoviedb.org)
2. Create a free account
3. Go to Settings > API
4. Request an API key (Developer option)
5. Copy your API key

### 2. Setup PostgreSQL on Aiven.io

1. Go to [https://aiven.io](https://aiven.io)
2. Create a free account
3. Create a new PostgreSQL service (free tier available)
4. Once created, go to the service overview
5. Copy the Service URI (connection string)
6. It looks like: `postgres://username:password@host:port/database`

### 3. Clone and Setup Project

```bash
# Clone the repository
git clone <repository-url>
cd netflix-clone-pro

# Setup Backend
cd server
npm install

# Create .env file and add your credentials
cp .env.example .env
# Edit .env with your actual credentials

# Setup Frontend
cd ../client
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 4. Configure Environment Variables

Edit `server/.env`:

```env
PORT=5000
DATABASE_URL=postgres://your-username:your-password@your-host:your-port/your-database
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
TMDB_API_KEY=your-tmdb-api-key-here
TMDB_BASE_URL=https://api.themoviedb.org/3
CLIENT_URL=http://localhost:5173
```

### 5. Run the Application

```bash
# Terminal 1 - Start Backend
cd server
npm run dev

# Terminal 2 - Start Frontend
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/movies/trending | Get trending movies | Yes |
| GET | /api/movies/top-rated | Get top rated movies | Yes |
| GET | /api/movies/popular | Get popular movies | Yes |
| GET | /api/movies/upcoming | Get upcoming movies | Yes |
| GET | /api/health | Health check | No |

## Database Schema

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Screenshots

### Login Page
Netflix-style login with background image and dark overlay.

### Home Page
Hero banner with featured movie and horizontal scrolling movie rows.

### Movie Rows
Trending, Top Rated, Popular, and Upcoming movies with hover effects.

## Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 24-hour expiration
- Protected API routes with middleware
- CORS configured for specific origins
- Environment variables for sensitive data

## Customization

### Change Theme Colors
Edit `client/tailwind.config.js`:

```javascript
colors: {
  netflix: {
    black: '#141414',
    dark: '#181818',
    red: '#E50914',    // Change this
    gray: '#808080',
    lightgray: '#b3b3b3'
  }
}
```

### Add More Movie Categories

1. Add new route in `server/routes/movies.js`
2. Add new API method in `client/src/services/api.js`
3. Add new row in `client/src/pages/Home.jsx`

## Troubleshooting

### Database Connection Issues
- Verify your Aiven.io connection string
- Ensure SSL is enabled in `config/db.js`
- Check if your IP is whitelisted in Aiven

### TMDb API Issues
- Verify your API key is correct
- Check API rate limits
- Ensure the API key is active

### CORS Errors
- Verify `CLIENT_URL` in server `.env` matches your frontend URL
- Check that the backend is running

## Deployment

### Backend (Railway/Render/Heroku)
1. Push code to GitHub
2. Connect repository to platform
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Import project in Vercel/Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variables
6. Deploy

## License

This project is for educational purposes only. Not affiliated with Netflix.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Acknowledgments

- [TMDb](https://www.themoviedb.org) for movie data API
- [Aiven](https://aiven.io) for PostgreSQL hosting
- Netflix for the UI inspiration
