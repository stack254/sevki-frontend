# Sevco Machinery frontend

React/Vite storefront for Sevco Machinery. Customers can browse equipment, maintain a cart and send an order to the sales team for final confirmation through WhatsApp.

## Local development

```bash
npm install
npm run dev
```

The development server expects the Django API at `http://localhost:8000/api`. Set `VITE_API_BASE_URL` to override it.

## Production

1. Copy `.env.example` to the environment configuration and set `VITE_API_BASE_URL` when the API is not served from `/api` on the same domain.
2. Run `npm run check` to lint and build the application.
3. Deploy the generated `dist/` directory behind HTTPS.
4. Configure the web server to return `index.html` for client-side routes such as `/products/:id` and `/category/:id/*`.
5. Allow the production frontend origin in Django CORS/CSRF settings when the API uses a separate domain.

No card or mobile-money data is collected by this frontend. Availability, delivery and payment instructions are confirmed directly by the sales team.
