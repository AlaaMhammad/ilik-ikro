import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'تم التوصيل';
      case 'in-progress':
        return 'قيد التحضير';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'birthday-gifts':
        return 'هدايا أعياد الميلاد';
      case 'wedding-gifts':
        return 'هدايا الزواج';
      case 'graduation-gifts':
        return 'هدايا التخرج';
      case 'baby-gifts':
        return 'هدايا المواليد';
      case 'holiday-gifts':
        return 'هدايا الأعياد';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'birthday-gifts':
        return '🎂';
      case 'wedding-gifts':
        return '💍';
      case 'graduation-gifts':
        return '🎓';
      case 'baby-gifts':
        return '👶';
      case 'holiday-gifts':
        return '🎉';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">سجل الطلبات</h2>
        <p className="text-gray-600">تاريخ طلبات الهدايا الخاصة بك</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
        <button
          onClick={() => setActiveFilter('all')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'all'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button
          onClick={() => setActiveFilter('in-progress')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'in-progress'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          جارية ({orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length})
        </button>
        <button
          onClick={() => setActiveFilter('completed')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
            activeFilter === 'completed'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-600'
          }`}
        >
          مكتملة ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
            <span className="text-5xl">📦</span>
          </div>
          <p className="text-gray-600 mb-2">لا توجد طلبات</p>
          <p className="text-sm text-gray-500">ابدأ بطلب هديتك الأولى!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div
              key={order.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Order Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div>
                    <h3 className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</h3>
                    <p className="text-xs text-gray-600">{order.details}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </span>
              </div>

              {/* Order Details */}
              <div className="space-y-2 mb-3">
                {order.problemDescription && (
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-gray-500">📝</span>
                    <p className="text-gray-600 flex-1">{order.problemDescription}</p>
                  </div>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <span>📅</span>
                    <span>{order.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>⏰</span>
                    <span>{order.time}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span>📍</span>
                  <span>{order.address}</span>
                </div>
                {order.phoneNumber && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>📞</span>
                    <span>{order.phoneNumber}</span>
                  </div>
                )}
                {order.urgencyLevel && (
                  <div className="flex items-center gap-2 text-sm">
                    <span>🚚</span>
                    <span className="text-gray-600">{order.urgencyLevel}</span>
                  </div>
                )}
              </div>

              {/* Order Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">الإجمالي:</span>
                  <span className="text-pink-700">{order.price} ر.س</span>
                </div>
                {order.status === 'completed' && (
                  <button
                    onClick={() => onReorder(order)}
                    className="text-sm text-pink-600 hover:text-pink-700 hover:underline"
                  >
                    إعادة الطلب
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700">إجمالي الإنفاق:</span>
            <span className="text-pink-700">{orders.reduce((sum, order) => sum + order.price, 0)} ر.س</span>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            شكراً لك على ثقتك في ilik ikro 🎁
          </p>
        </div>
      )}
    </div>
  );
}
