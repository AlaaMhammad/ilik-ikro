import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'birthday-gifts': return 'هدايا أعياد الميلاد';
      case 'wedding-gifts': return 'هدايا الزواج';
      case 'graduation-gifts': return 'هدايا التخرج';
      case 'baby-gifts': return 'هدايا المواليد';
      case 'holiday-gifts': return 'هدايا الأعياد';
      default: return 'هدية مميزة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'birthday-gifts': return '🎂';
      case 'wedding-gifts': return '💍';
      case 'graduation-gifts': return '🎓';
      case 'baby-gifts': return '👶';
      case 'holiday-gifts': return '🎉';
      default: return '🎁';
    }
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-br from-pink-600 via-rose-600 to-purple-700 pt-8 pb-32 px-4 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/5 rounded-full"></div>
        
        <div className="relative z-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <h1 className="text-white mb-2">مرحباً بك في ilik ikro</h1>
            <p className="text-white/90 text-sm">هدايا مميزة لكل المناسبات 🎁</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{orders.length}</div>
              <div className="text-xs text-white/90">إجمالي الطلبات</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{pendingOrders.length}</div>
              <div className="text-xs text-white/90">قيد التحضير</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{completedOrders.length}</div>
              <div className="text-xs text-white/90">تم التوصيل</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Floating Cards */}
      <div className="px-4 -mt-20 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">🎁</span>
            </div>
            <p className="text-gray-800 text-center">اطلب هدية</p>
          </button>
          
          <button
            onClick={onViewHistory}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-gray-800 text-center">طلباتي</p>
          </button>
        </div>
      </div>

      {/* Active Orders Section */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">الطلبات الجارية</h3>
            <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs">
              {pendingOrders.length} طلب
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map(order => (
              <div key={order.id} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'قيد التحضير'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>⏰</span>
                        <span>{order.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-600">📍 {order.address}</span>
                      <span className="text-pink-700">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pendingOrders.length > 3 && (
            <button
              onClick={onViewHistory}
              className="w-full mt-3 bg-white border border-gray-200 hover:border-pink-300 text-gray-700 rounded-xl py-3 transition-colors text-sm"
            >
              عرض جميع الطلبات ({pendingOrders.length})
            </button>
          )}
        </div>
      )}

      {/* Popular Services */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">المناسبات الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🎂</span>
            <p className="text-sm mb-1">أعياد الميلاد</p>
            <p className="text-xs opacity-90">من 150 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">💍</span>
            <p className="text-sm mb-1">هدايا الزواج</p>
            <p className="text-xs opacity-90">من 300 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🎓</span>
            <p className="text-sm mb-1">هدايا التخرج</p>
            <p className="text-xs opacity-90">من 200 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">👶</span>
            <p className="text-sm mb-1">هدايا المواليد</p>
            <p className="text-xs opacity-90">من 180 ر.س</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 rounded-2xl p-5 border border-pink-200 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">لماذا ilik ikro؟</h4>
              <p className="text-sm text-gray-600">هدايا فريدة لكل المناسبات السعيدة</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-pink-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>هدايا منتقاة بعناية فائقة</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-pink-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>تغليف فاخر ومميز</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-pink-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>توصيل سريع وآمن</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-pink-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>بطاقة تهنئة مجانية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">آراء العملاء</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">هدايا رائعة ومميزة! التغليف كان فخم جداً وأسعد المستلم بشكل كبير. شكراً ilik ikro!</p>
            <p className="text-xs text-gray-500">نورة العتيبي - هدية عيد ميلاد</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">طلبت هدية زواج فاخرة ووصلت في الوقت المحدد. الجودة ممتازة والسعر مناسب.</p>
            <p className="text-xs text-gray-500">خالد الشمري - هدية زواج</p>
          </div>
        </div>
      </div>

      {/* Special Offer Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">🎊</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">عروض المواسم</h4>
              <p className="text-sm text-white/90 mb-3">خصومات مميزة على باقات الهدايا الفاخرة!</p>
              <button
                onClick={onSelectService}
                className="bg-white text-pink-700 px-6 py-2 rounded-lg text-sm hover:bg-pink-50 transition-colors"
              >
                اطلب الآن
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
