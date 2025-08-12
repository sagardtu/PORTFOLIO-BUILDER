# portfolio-builder

Starter MERN Portfolio Builder

## Quick start

1. Configure environment variables in `server/.env`
2. Install dependencies and run server:

```bash
cd server
npm install
npm run dev
```

3. In another terminal, start client:

```bash
cd client
npm install
npm start
```

Frontend uses Chakra UI and Cloudinary unsigned uploads (set REACT_APP_CLOUDINARY_* variables in client/.env)

To deploy as single service: build client and place `client/build` then set NODE_ENV=production when running server.
