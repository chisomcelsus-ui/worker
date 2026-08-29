const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const multer = require('multer');
const Stripe = require('stripe');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 4242;
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const productFile = path.join(dataDir, 'products.json');
const orderFile = path.join(dataDir, 'orders.json');
const upload = multer({ dest: uploadsDir });

function loadJson(filePath, fallback) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    return fallback;
  }
}

function saveJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/products', (req, res) => {
  const products = loadJson(productFile, []);
  res.json(products);
});

app.post('/create-checkout-session', async (req, res) => {
  const products = loadJson(productFile, []);
  const items = req.body.items || [];

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart must contain at least one item.' });
  }

  const lineItems = items.map((cartItem) => {
    const product = products.find((item) => item.id === cartItem.id);
    if (!product) return null;
    return {
      price_data: {
        currency: 'usd',
        product_data: {
          name: product.name,
          description: product.description,
        },
        unit_amount: product.price,
      },
      quantity: cartItem.quantity,
    };
  }).filter(Boolean);

  if (lineItems.length === 0) {
    return res.status(400).json({ error: 'No valid products found in cart.' });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: lineItems,
    success_url: `${req.protocol}://${req.get('host')}/success.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.protocol}://${req.get('host')}/index.html`,
  });

  res.json({ url: session.url });
});

app.post('/upload-product', upload.single('file'), (req, res) => {
  const { name, description, price, category } = req.body;
  if (!req.file || !name || !price) {
    return res.status(400).json({ error: 'Name, price, and file are required.' });
  }

  const products = loadJson(productFile, []);
  const id = `prod_${Date.now()}`;
  const product = {
    id,
    name,
    description: description || 'A downloadable game or app.',
    price: parseInt(price, 10),
    category: category || 'game',
    filename: req.file.filename,
    originalName: req.file.originalname,
  };
  products.push(product);
  saveJson(productFile, products);
  res.redirect('/admin.html');
});

app.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orders = loadJson(orderFile, []);
    orders.push({ id: session.id, customer_email: session.customer_details?.email, amount_total: session.amount_total, created: Date.now() });
    saveJson(orderFile, orders);
  }

  res.json({ received: true });
});

app.get('/download/:id', (req, res) => {
  const products = loadJson(productFile, []);
  const product = products.find((product) => product.id === req.params.id);
  if (!product) {
    return res.status(404).send('Product not found.');
  }

  const filePath = path.join(uploadsDir, product.filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('File not found.');
  }

  res.download(filePath, product.originalName);
});

app.get('/success.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'success.html'));
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
