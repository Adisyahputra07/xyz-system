"use client";

import { useEffect, useState, FormEvent } from 'react';
import Link from 'next/link';

interface Product {
  id: number;
  brand: string;
  type: string;
  stock: number;
  price: number;
  description: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (query = '') => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3001/products${query ? `?search=${encodeURIComponent(query)}` : ''}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('Failed to fetch:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    fetchProducts(search);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus data kendaraan ini?')) {
      try {
        const res = await fetch(`http://localhost:3001/products/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setProducts(products.filter(p => p.id !== id));
        }
      } catch (err) {
        console.error('Failed to delete:', err);
      }
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>PT XYZ Automotive</h1>
        <p>Manajemen Data Kendaraan Bekas</p>
      </div>

      <div className="card">
        <div className="controls-row">
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', flex: 1 }}>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Cari berdasarkan Merek (contoh: Toyota, Daihatsu)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1rem' }}>Cari</button>
            {search && (
              <button 
                type="button" 
                className="btn btn-edit" 
                onClick={() => { setSearch(''); fetchProducts(''); }}
              >
                Reset
              </button>
            )}
          </form>
          <Link href="/create" className="btn btn-primary">
            + Tambah Kendaraan
          </Link>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Merek</th>
                <th>Jenis</th>
                <th>Stok</th>
                <th>Harga (Rp)</th>
                <th>Keterangan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="empty-state">Memuat data dari database...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-state">Tidak ada data kendaraan ditemukan.</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>#{product.id}</td>
                    <td style={{ fontWeight: 500 }}>{product.brand}</td>
                    <td>{product.type}</td>
                    <td>
                      <span className={`stock-badge ${product.stock <= 2 ? 'low' : ''}`}>
                        {product.stock} Unit
                      </span>
                    </td>
                    <td className="price-tag">{product.price.toLocaleString('id-ID')}</td>
                    <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={product.description}>
                      {product.description}
                    </td>
                    <td className="actions">
                      <Link href={`/edit/${product.id}`} className="btn btn-edit">Edit</Link>
                      <button onClick={() => handleDelete(product.id)} className="btn btn-danger">Hapus</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
