import React, { useState } from 'react';
import './App.css';

// Data produk sementara (nanti dari database)
const initialProducts = [
  { id: 1, name: 'Nasi Goreng', price: 15000, stock: 50 },
  { id: 2, name: 'Mie Ayam', price: 12000, stock: 30 },
  { id: 3, name: 'Es Teh', price: 5000, stock: 100 },
  { id: 4, name: 'Es Jeruk', price: 6000, stock: 80 },
  { id: 5, name: 'Air Mineral', price: 4000, stock: 200 },
  { id: 6, name: 'Ayam Bakar', price: 20000, stock: 25 },
];

function App() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [activePage, setActivePage] = useState('kasir');
  const [bayar, setBayar] = useState('');

  // Tambah produk ke keranjang
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Kurangi qty di keranjang
  const removeFromCart = (productId) => {
    const existing = cart.find(item => item.id === productId);
    if (existing.qty === 1) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, qty: item.qty - 1 }
          : item
      ));
    }
  };

  // Hitung total
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const kembalian = parseInt(bayar) - total;

  // Proses transaksi
  const prosesBayar = () => {
    if (cart.length === 0) return alert('Keranjang masih kosong!');
    if (!bayar || parseInt(bayar) < total) return alert('Uang bayar kurang!');

    const transaksi = {
      id: Date.now(),
      items: [...cart],
      total,
      bayar: parseInt(bayar),
      kembalian,
      waktu: new Date().toLocaleString('id-ID'),
    };

    setTransactions([transaksi, ...transactions]);
    setCart([]);
    setBayar('');
    alert(`Transaksi berhasil! Kembalian: Rp ${kembalian.toLocaleString('id-ID')}`);
  };

  const formatRupiah = (num) => `Rp ${num.toLocaleString('id-ID')}`;

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1>🛒 Kasir App</h1>
        <nav>
          <button
            className={activePage === 'kasir' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActivePage('kasir')}
          >
            Kasir
          </button>
          <button
            className={activePage === 'riwayat' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setActivePage('riwayat')}
          >
            Riwayat ({transactions.length})
          </button>
        </nav>
      </header>

      {/* HALAMAN KASIR */}
      {activePage === 'kasir' && (
        <div className="kasir-layout">

          {/* DAFTAR PRODUK */}
          <div className="product-section">
            <h2>Daftar Produk</h2>
            <div className="product-grid">
              {products.map(product => (
                <div key={product.id} className="product-card" onClick={() => addToCart(product)}>
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">{formatRupiah(product.price)}</div>
                  <div className="product-stock">Stok: {product.stock}</div>
                  <button className="btn-add">+ Tambah</button>
                </div>
              ))}
            </div>
          </div>

          {/* KERANJANG */}
          <div className="cart-section">
            <h2>Keranjang</h2>

            {cart.length === 0 ? (
              <p className="empty-cart">Belum ada item</p>
            ) : (
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-controls">
                      <button onClick={() => removeFromCart(item.id)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => addToCart(item)}>+</button>
                    </div>
                    <div className="cart-item-price">{formatRupiah(item.price * item.qty)}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="cart-total">
              <strong>Total: {formatRupiah(total)}</strong>
            </div>

            <div className="bayar-section">
              <label>Uang Bayar:</label>
              <input
                type="number"
                value={bayar}
                onChange={(e) => setBayar(e.target.value)}
                placeholder="Masukkan jumlah uang"
              />
              {bayar && parseInt(bayar) >= total && (
                <p className="kembalian">Kembalian: {formatRupiah(kembalian)}</p>
              )}
              <button className="btn-bayar" onClick={prosesBayar}>
                💳 Proses Bayar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HALAMAN RIWAYAT */}
      {activePage === 'riwayat' && (
        <div className="riwayat-section">
          <h2>Riwayat Transaksi</h2>
          {transactions.length === 0 ? (
            <p>Belum ada transaksi.</p>
          ) : (
            transactions.map(t => (
              <div key={t.id} className="transaksi-card">
                <div className="transaksi-header">
                  <strong>#{t.id}</strong>
                  <span>{t.waktu}</span>
                </div>
                {t.items.map(item => (
                  <div key={item.id} className="transaksi-item">
                    {item.name} x{item.qty} = {formatRupiah(item.price * item.qty)}
                  </div>
                ))}
                <div className="transaksi-footer">
                  <span>Total: {formatRupiah(t.total)}</span>
                  <span>Bayar: {formatRupiah(t.bayar)}</span>
                  <span>Kembalian: {formatRupiah(t.kembalian)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;