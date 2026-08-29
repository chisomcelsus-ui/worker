# PixelPlay Hub

A local storefront for selling downloadable games and apps with Stripe Checkout.

## What this includes

- Frontend product catalog and cart UI
- Admin upload page for adding game/app files and metadata
- Express backend with Stripe payment session creation
- Secure download endpoint for purchased files
- Local file storage in `uploads/`

> Note: This marketplace is designed for legally distributable files. Do not upload or sell unlicensed commercial titles such as GTA or Call of Duty unless you hold distribution rights.

## Setup

1. Install dependencies:

```bash
cd "c:/Users/pc/onedrive/desktop/blocks"
npm install
```

2. Create a `.env` file in the project root with your Stripe keys:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
PORT=4242
```

3. Start the server:

```bash
npm start
```

4. Open `index.html` in the browser or go to `http://localhost:4242/index.html`.

## Stripe webhook setup (recommended)

For secure download completion, run the Stripe CLI and forward events to the local webhook endpoint:

```bash
stripe login
stripe listen --forward-to localhost:4242/webhook
```

Then copy the webhook secret into your `.env` file.

## Uploading files

Open `admin.html` in the browser or visit `http://localhost:4242/admin.html`.

Use the form to upload a game or app file. The publish form will create a product you can sell immediately.

## Testing purchases

1. Add products to the cart on the storefront.
2. Click Checkout.
3. Stripe will open a test checkout flow.
4. After purchase, use the success page to access download links.

## Notes

- Uploaded files are stored locally in `uploads/`.
- Product metadata is stored in `data/products.json`.
- Orders are stored in `data/orders.json`.
