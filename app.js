const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

const products = [
  { product: 'Headphones', Dealers: ['Dealer1', 'Dealer2', 'Dealer3'] },
  { product: 'Laptop', Dealers: ['Dealer1', 'Dealer2', 'Dealer3'] },
  { product: 'Mouse', Dealers: ['Dealer1', 'Dealer2'] },
  { product: 'Printer', Dealers: ['Dealer1', 'Dealer2', 'Dealer3', 'Dealer4'] }
];

app.use(cors());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'html', 'index.html'));
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/getdealers/:product', (req, res) => {
  const product = req.params.product;
  const productData = products.find(p => p.product === product);

  if (productData) {
    res.json({ dealers: productData.Dealers });
  } else {
    res.status(404).send('Product not found');
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
