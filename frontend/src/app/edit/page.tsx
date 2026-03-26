"use client";

import { useState, useEffect, FormEvent, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

function EditProductContent() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const [formData, setFormData] = useState({
    brand: '',
    type: '',
    stock: '',
    price: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!user) return;
      try {
        const res = await api.get(`/products/${id}`);
        const data = res.data;
        setFormData({
          brand: data.brand,
          type: data.type,
          stock: data.stock.toString(),
          price: data.price.toString(),
          description: data.description
        });
      } catch (err: any) {
        setError(err.response?.data?.message || err.message || 'Produk tidak ditemukan');
      } finally {
        setInitialLoading(false);
      }
    };
    if (user && id) {
      fetchProduct();
    }
  }, [id, user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.put(`/products/${id}`, {
        brand: formData.brand,
        type: formData.type,
        stock: Number(formData.stock),
        price: Number(formData.price),
        description: formData.description
      });

      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Gagal mengubah kendaraan');
      setLoading(false);
    }
  };

  if (authLoading || !user || initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
        <div className="animate-pulse text-xl">
          {authLoading || !user ? 'Memverifikasi sesi...' : 'Memuat data kendaraan...'}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <div className="header">
        <h1>Edit Kendaraan</h1>
        <p>ID Kendaraan: #{id}</p>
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
              {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function EditProduct() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
        <div className="animate-pulse text-xl">Memuat...</div>
      </div>
    }>
      <EditProductContent />
    </Suspense>
  );
}
