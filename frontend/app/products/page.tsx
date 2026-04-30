'use client';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

interface Item {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export default function ProductsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch('https://cs-sbd-10-production.up.railway.app/items');
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setItems(data.payload);
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchItems();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6 dark:text-white">Produk Tersedia</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-2 dark:text-white">{item.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Stok: {item.stock}</p>
              <p className="text-blue-600 dark:text-yellow-300 font-bold text-xl">
                Rp {item.price.toLocaleString('id-ID')}
              </p>
              <button className="mt-4 w-full bg-blue-600 dark:bg-indigo-500 text-white py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-indigo-600 transition">
                Beli
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}