# HireNGO

A responsive MERN-style demonstration website for connecting NGOs and volunteers.

## Technologies

- React 18, Vite, Tailwind CSS, React Router, and Lucide React
- Node.js, Express, Mongoose, and MongoDB Atlas

## Install

```powershell
npm install --prefix client
npm install --prefix server
```

## Configure MongoDB

Copy `server/.env.example` to `server/.env`, then replace the placeholder with an Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/hirengo?retryWrites=true&w=majority
```

Never commit `.env`. If `MONGO_URI` is absent, the API starts but newsletter storage is unavailable. Configure the Atlas database user, network access, and connection string in MongoDB Atlas.

The implemented API is limited to the newsletter subscription endpoint. NGO
registration and volunteer management features are intentionally not included.

For a frontend API URL other than the Vite development proxy, copy `client/.env.example` to `client/.env` and set:

```env
VITE_API_URL=http://localhost:5000
```

## Run

From the project root, in separate terminals:

```powershell
npm run server
npm run dev
```

The client runs through Vite (normally at http://localhost:5173) and the API at http://localhost:5000.

## Validate

```powershell
npm run build
npm run lint
```# HireNGO
