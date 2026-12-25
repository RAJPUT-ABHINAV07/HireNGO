# HireNGO

A responsive MERN-style demonstration platform for connecting NGOs and volunteers.

## Technology

- React 18, Vite, Tailwind CSS, React Router, and Lucide React
- Node.js, Express, Mongoose, and MongoDB Atlas

## Install

```powershell
npm install --prefix client
npm install --prefix server
```

## Configure MongoDB Atlas

Copy `server/.env.example` to `server/.env`, then set `MONGO_URI` to a MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/hirengo?retryWrites=true&w=majority
```

Configure the Atlas database user and network access for the cluster. Never commit `.env` or real credentials.

Seed the initial jobs after configuring MongoDB:

```powershell
npm --prefix server run seed:jobs
```

For a frontend API URL other than the Vite development proxy, copy `client/.env.example` to `client/.env` and set:

```env
VITE_API_URL=http://localhost:5000
```

## Run

From the project root, use separate terminals:

```powershell
npm run server
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000

## Job APIs

- `GET /api/jobs` — list jobs; supports `cause`, `city`, `jobType`, `search`, `page`, and `limit`
- `GET /api/jobs/:id` — view one job

## Validate

```powershell
npm run build
npm run lint
```
