"use client";

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateProduct() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    brand: '',
    type: '',
    stock: '',
    price: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:3001/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: formData.brand,
          type: formData.type,
          stock: Number(formData.stock),
          price: Number(formData.price),
          description: formData.description
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Gagal menambahkan kendaraan');
      }

      router.push('/');
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <div className="header">
        <h1>Tambah Kendaraan Baru</h1>
        <p>PT XYZ Automotive</p>
      </div>

      <div className="card">
        {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Merek Kendaraan (contoh: Toyota, Daihatsu)</label>
            <input type="text" name="brand" className="form-control" value={formData.brand} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Jenis Kendaraan (contoh: SUV, Sedan)</label>
            <input type="text" name="type" className="form-control" value={formData.type} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Jumlah Stok</label>
            <input type="number" name="stock" className="form-control" value={formData.stock} onChange={handleChange} required min="0" />
          </div>

          <div className="form-group">
            <label className="form-label">Harga (Rp)</label>
            <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} required min="0" />
          </div>

          <div className="form-group">
            <label className="form-label">Keterangan</label>
            <textarea name="description" className="form-control" rows={4} value={formData.description} onChange={handleChange} required></textarea>
          </div>

          <div className="form-actions">
            <Link href="/" className="btn btn-edit" style={{ flex: 1 }}>Batal</Link>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={loading}>
              {loading ? 'Menyimpan...' : 'Simpan Data'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
