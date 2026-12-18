# Maria web client

Browse the Commandments from Maria API in a React Router single-page app.

## Run locally

1. In the sibling `maria-api` checkout, install dependencies with `npm install`.
   The API README lists the Node.js and `psql` requirements. Leave the database
   running in its own terminal.

   ```sh
   npm run db:serve
   ```

2. In a second API terminal, apply the migrations and seed the database.

   ```sh
   npm run db:migrate
   npm run db:seed
   ```

   Add `http://localhost:5173` to `CORS_ALLOWED_ORIGINS` in
   `maria-api/.env.local`. Keep any existing entries and separate origins with
   commas. Use the exact browser origin, including the port and without a
   trailing slash.

   ```dotenv
   CORS_ALLOWED_ORIGINS=http://localhost:5173
   ```

   Start or restart the API with `npm run dev`.

3. In `maria-web-client`, install dependencies and start the client.

   ```sh
   npm install
   npm run dev
   ```

   Open `http://localhost:5173/`. The app redirects to `/commandments` and
   displays the numbered list from the API.

The client defaults to `http://localhost:3000` for the API. If your API uses
another address, set `VITE_MARIA_API_BASE_URL` in the client's `.env` and
restart the client. Use the base URL without the `/api` suffix.

For a development tunnel, set `DEV_ALLOWED_HOSTS` in the client's `.env` to
one or more trusted hostnames, separated by commas, then restart the client:

```dotenv
DEV_ALLOWED_HOSTS=example.my-website.com
```

Use hostnames without a protocol or port. When unset, Vite's default local
hosts remain allowed.

## Preview a build

Run `npm run build` to generate the SPA in `build/client`, then
`PORT=4173 npm start` to preview it at `http://localhost:4173`.
Add that origin to the API allowlist before opening the preview. The client
picks up `VITE_MARIA_API_BASE_URL` at build time.
