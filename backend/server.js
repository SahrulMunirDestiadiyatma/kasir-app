const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data sementara (nanti kita ganti dengan database)
let products = [
  { id: 1, name: 'Nasi Goreng', price: 15000, stock: 50 },
  { id: 2, name: 'Mie Ayam', price: 12000, stock: 30 },
  { id: 3, name: 'Es Teh', price: 5000, stock: 100 },
  { id: 4, name: 'Es Jeruk', price: 6000, stock: 80 },
  { id: 5, name: 'Air Mineral', price: 4000, stock: 200 },
  { id: 6, name: 'Ayam Bakar', price: 20000, stock: 25 },
];

let transactions = [];

// ===== ROUTES PRODUK =====

// Ambil semua produk
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Tambah produk baru
app.post('/api/products', (req, res) => {
  const { name, price, stock } = req.body;
  const newProduct = {
    id: Date.now(),
    name,
    price: parseInt(price),
    stock: parseInt(stock),
  };
  products.push(newProduct);
  res.json(newProduct);
});

// Edit produk
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, stock } = req.body;
  products = products.map(p =>
    p.id === id ? { ...p, name, price: parseInt(price), stock: parseInt(stock) } : p
  );
  res.json({ message: 'Produk diupdate' });
});

// Hapus produk
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: 'Produk dihapus' });
});

// ===== ROUTES TRANSAKSI =====

// Ambil semua transaksi
app.get('/api/transactions', (req, res) => {
  res.json(transactions);
});

// Buat transaksi baru
app.post('/api/transactions', (req, res) => {
  const { items, total, bayar, kembalian } = req.body;

  // Kurangi stok produk
  items.forEach(item => {
    products = products.map(p =>
      p.id === item.id ? { ...p, stock: p.stock - item.qty } : p
    );
  });

  const transaksi = {
    id: Date.now(),
    items,
    total,
    bayar,
    kembalian,
    waktu: new Date().toLocaleString('id-ID'),
  };

  transactions.unshift(transaksi);
  res.json(transaksi);
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});