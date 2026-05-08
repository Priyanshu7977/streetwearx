import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { PageLoader } from '../components/Loader';

const STATUS_COLORS = {
  Pending: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  Processing: 'text-blue-400 border-blue-400/30 bg-blue-400/10',
  Shipped: 'text-brand-orange border-brand-orange/30 bg-brand-orange/10',
  Delivered: 'text-green-400 border-green-400/30 bg-green-400/10',
  Cancelled: 'text-brand-red border-brand-red/30 bg-brand-red/10',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/user')
      .then(({ data }) => setOrders(data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="pt-16 min-h-screen">
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-5xl md:text-7xl tracking-wider text-white">ORDERS</h1>
          <p className="text-brand-muted text-sm font-mono mt-2">{orders.length} orders total</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {orders.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-5xl text-brand-gray-border tracking-wider mb-4">NO ORDERS YET</p>
            <p className="text-brand-muted text-sm font-mono mb-10">Time to start dropping some heat</p>
            <Link to="/shop" className="btn-primary">Browse Shop</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div key={order._id} className="border border-brand-gray-border bg-brand-gray p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <p className="text-xs font-mono text-brand-muted">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs font-mono text-brand-muted mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] tracking-widest uppercase font-mono px-3 py-1 border ${STATUS_COLORS[order.status] || 'text-brand-muted'}`}>
                      {order.status}
                    </span>
                    <span className="text-lg font-mono text-brand-red">${order.totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2">
                  {order.products.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 shrink-0 bg-brand-gray-light p-2">
                      {item.image && (
                        <img src={item.image} alt={item.title} className="w-10 h-12 object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }} />
                      )}
                      <div>
                        <p className="text-xs text-brand-text max-w-[120px] truncate">{item.title}</p>
                        <p className="text-[10px] text-brand-muted font-mono">Qty: {item.quantity} · ${item.priceAtPurchase}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {order.shippingAddress?.city && (
                  <p className="text-[10px] font-mono text-brand-muted mt-3">
                    Shipping to: {order.shippingAddress.city}, {order.shippingAddress.state}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
