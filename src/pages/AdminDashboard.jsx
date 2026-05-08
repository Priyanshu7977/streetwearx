import React, { useEffect, useState, useCallback } from 'react';
import api from '../utils/api';
import { PageLoader } from '../components/Loader';
import Toast from '../components/Toast';

const TABS = ['Products', 'Orders', 'Add Product'];
const CATEGORIES = ['Men', 'Women', 'Streetwear', 'Hoodies', 'Accessories', 'Sneakers', 'Jackets', 'Unisex'];
const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_COLORS = {
  Pending: 'text-yellow-400 border-yellow-400/30',
  Processing: 'text-blue-400 border-blue-400/30',
  Shipped: 'text-orange-400 border-orange-400/30',
  Delivered: 'text-green-400 border-green-400/30',
  Cancelled: 'text-red-400 border-red-400/30',
};

const emptyProduct = { title: '', description: '', price: '', image: '', category: 'Men', stock: '100', tags: '', featured: false };

export default function AdminDashboard() {
  const [tab, setTab] = useState('Products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const loadProducts = useCallback(async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch { showToast('Failed to load products', 'error'); }
  }, []);

  const loadOrders = useCallback(async () => {
    try {
      const { data } = await api.get('/orders/admin');
      setOrders(data);
    } catch { showToast('Failed to load orders', 'error'); }
  }, []);

  useEffect(() => {
    Promise.all([loadProducts(), loadOrders()]).finally(() => setLoading(false));
  }, [loadProducts, loadOrders]);

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm({ ...productForm, [name]: type === 'checkbox' ? checked : value });
  };

  const openEdit = (product) => {
    setEditingProduct(product._id);
    setProductForm({
      title: product.title,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
      tags: product.tags?.join(', ') || '',
      featured: product.featured || false,
    });
    setTab('Add Product');
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!productForm.title || !productForm.price || !productForm.image || !productForm.category) {
      showToast('Fill all required fields', 'error'); return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        stock: Number(productForm.stock),
        tags: productForm.tags ? productForm.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      };
      if (editingProduct) {
        await api.put(`/products/${editingProduct}`, payload);
        showToast('Product updated');
      } else {
        await api.post('/products', payload);
        showToast('Product created');
      }
      setProductForm(emptyProduct);
      setEditingProduct(null);
      setTab('Products');
      await loadProducts();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save product', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      showToast('Product deleted');
      setDeleteConfirm(null);
    } catch {
      showToast('Failed to delete', 'error');
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      setOrders(orders.map((o) => o._id === orderId ? { ...o, status } : o));
      showToast('Status updated');
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="pt-16 min-h-screen">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Header */}
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-4xl tracking-wider text-white">ADMIN</h1>
              <p className="text-brand-muted text-xs font-mono mt-1">StreetWearX Control Center</p>
            </div>
            <div className="flex gap-4 text-center">
              <div className="border border-brand-gray-border px-4 py-2">
                <p className="font-mono text-xl text-white">{products.length}</p>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-mono">Products</p>
              </div>
              <div className="border border-brand-gray-border px-4 py-2">
                <p className="font-mono text-xl text-white">{orders.length}</p>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-mono">Orders</p>
              </div>
              <div className="border border-brand-gray-border px-4 py-2">
                <p className="font-mono text-xl text-brand-red">
                  ${orders.reduce((s, o) => s + o.totalPrice, 0).toFixed(0)}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-brand-muted font-mono">Revenue</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-brand-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex">
            {TABS.map((t) => (
              <button key={t} onClick={() => { setTab(t); if (t !== 'Add Product') { setEditingProduct(null); setProductForm(emptyProduct); } }}
                className={`px-6 py-4 text-xs tracking-widest uppercase font-mono border-b-2 transition-colors ${tab === t ? 'border-brand-red text-white' : 'border-transparent text-brand-muted hover:text-white'}`}>
                {t === 'Add Product' && editingProduct ? 'Edit Product' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* PRODUCTS TAB */}
        {tab === 'Products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="label">{products.length} products</p>
              <button onClick={() => setTab('Add Product')} className="btn-primary text-xs">
                + Add Product
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-gray-border">
                    {['Product', 'Category', 'Price', 'Stock', 'Featured', 'Actions'].map((h) => (
                      <th key={h} className="text-left px-4 py-3 label">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gray-border">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-brand-gray/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.title} className="w-10 h-12 object-cover bg-brand-gray-light shrink-0"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=60'; }} />
                          <span className="text-brand-text font-body text-sm max-w-[200px] truncate">{p.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3"><span className="tag text-[10px]">{p.category}</span></td>
                      <td className="px-4 py-3 font-mono text-brand-red">${p.price.toFixed(2)}</td>
                      <td className="px-4 py-3 font-mono text-brand-text">{p.stock}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-mono ${p.featured ? 'text-green-400' : 'text-brand-muted'}`}>
                          {p.featured ? '✓ Yes' : '— No'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(p)} className="text-[10px] tracking-widest uppercase font-mono border border-brand-gray-border text-brand-muted hover:border-white hover:text-white px-2 py-1 transition-all">
                            Edit
                          </button>
                          {deleteConfirm === p._id ? (
                            <div className="flex gap-1">
                              <button onClick={() => handleDelete(p._id)} className="text-[10px] tracking-widest uppercase font-mono border border-brand-red text-brand-red px-2 py-1">Confirm</button>
                              <button onClick={() => setDeleteConfirm(null)} className="text-[10px] font-mono border border-brand-gray-border text-brand-muted px-2 py-1">Cancel</button>
                            </div>
                          ) : (
                            <button onClick={() => setDeleteConfirm(p._id)} className="text-[10px] tracking-widest uppercase font-mono border border-brand-gray-border text-brand-muted hover:border-brand-red hover:text-brand-red px-2 py-1 transition-all">
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === 'Orders' && (
          <div>
            <p className="label mb-6">{orders.length} total orders</p>
            <div className="flex flex-col gap-4">
              {orders.length === 0 ? (
                <p className="text-center text-brand-muted font-mono py-12">No orders yet</p>
              ) : orders.map((order) => (
                <div key={order._id} className="border border-brand-gray-border bg-brand-gray p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <p className="text-xs font-mono text-brand-text">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-xs font-mono text-brand-muted mt-0.5">
                        {order.userId?.name} · {order.userId?.email}
                      </p>
                      <p className="text-[10px] font-mono text-brand-muted">
                        {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-mono text-brand-red">${order.totalPrice.toFixed(2)}</span>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={`input-dark w-auto text-xs font-mono border ${STATUS_COLORS[order.status] || 'border-brand-gray-border'}`}
                      >
                        {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {order.products.map((item, i) => (
                      <div key={i} className="text-[10px] font-mono text-brand-muted bg-brand-gray-light px-2 py-1">
                        {item.title} ×{item.quantity}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADD/EDIT PRODUCT TAB */}
        {tab === 'Add Product' && (
          <div className="max-w-2xl">
            <p className="label mb-6">{editingProduct ? 'Edit Product' : 'Add New Product'}</p>
            <form onSubmit={handleProductSubmit} className="border border-brand-gray-border bg-brand-gray p-6">
              <div className="flex flex-col gap-5">
                <div>
                  <label className="label block mb-2">Title *</label>
                  <input name="title" value={productForm.title} onChange={handleFormChange} placeholder="Product title" className="input-dark" />
                </div>
                <div>
                  <label className="label block mb-2">Description *</label>
                  <textarea name="description" value={productForm.description} onChange={handleFormChange}
                    placeholder="Product description" className="input-dark h-24 resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label block mb-2">Price ($) *</label>
                    <input name="price" type="number" value={productForm.price} onChange={handleFormChange} placeholder="99.99" className="input-dark" step="0.01" min="0" />
                  </div>
                  <div>
                    <label className="label block mb-2">Stock</label>
                    <input name="stock" type="number" value={productForm.stock} onChange={handleFormChange} placeholder="100" className="input-dark" min="0" />
                  </div>
                </div>
                <div>
                  <label className="label block mb-2">Image URL *</label>
                  <input name="image" value={productForm.image} onChange={handleFormChange} placeholder="https://..." className="input-dark" />
                  {productForm.image && (
                    <img src={productForm.image} alt="preview" className="mt-2 w-20 h-24 object-cover bg-brand-gray-light"
                      onError={(e) => { e.target.style.display = 'none'; }} />
                  )}
                </div>
                <div>
                  <label className="label block mb-2">Category *</label>
                  <select name="category" value={productForm.category} onChange={handleFormChange} className="input-dark">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label block mb-2">Tags (comma-separated)</label>
                  <input name="tags" value={productForm.tags} onChange={handleFormChange} placeholder="hoodie, oversized, black" className="input-dark" />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" name="featured" id="featured" checked={productForm.featured} onChange={handleFormChange}
                    className="w-4 h-4 accent-brand-red cursor-pointer" />
                  <label htmlFor="featured" className="label cursor-pointer">Mark as Featured</label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={submitting} className="btn-primary flex-1 disabled:opacity-50">
                    {submitting ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
                  </button>
                  {editingProduct && (
                    <button type="button" onClick={() => { setEditingProduct(null); setProductForm(emptyProduct); setTab('Products'); }}
                      className="btn-outline">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
