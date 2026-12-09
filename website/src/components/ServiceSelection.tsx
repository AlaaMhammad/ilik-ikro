import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'birthday-gifts' as ServiceType,
      name: 'هدايا أعياد الميلاد',
      description: 'باقات هدايا مميزة لأعياد الميلاد',
      icon: '🎂',
      price: 'من 150 ريال',
      color: 'from-pink-600 to-rose-600',
      features: ['تغليف فاخر', 'بطاقة تهنئة', 'توصيل سريع', 'خيارات متعددة']
    },
    {
      id: 'wedding-gifts' as ServiceType,
      name: 'هدايا الزواج',
      icon: '💍',
      description: 'هدايا راقية للعروسين',
      price: 'من 300 ريال',
      color: 'from-purple-600 to-pink-600',
      features: ['هدايا فاخرة', 'تغليف VIP', 'بطاقة خاصة', 'توصيل مجاني']
    },
    {
      id: 'graduation-gifts' as ServiceType,
      name: 'هدايا التخرج',
      icon: '🎓',
      description: 'هدايا مميزة للخريجين والخريجات',
      price: 'من 200 ريال',
      color: 'from-indigo-600 to-purple-600',
      features: ['هدايا قيمة', 'تصميم أنيق', 'رسالة تهنئة', 'جودة عالية']
    },
    {
      id: 'baby-gifts' as ServiceType,
      name: 'هدايا المواليد',
      icon: '👶',
      description: 'باقات جميلة لاستقبال المولود الجديد',
      price: 'من 180 ريال',
      color: 'from-cyan-600 to-blue-600',
      features: ['منتجات آمنة', 'ألوان مبهجة', 'تغليف جميل', 'هدايا عملية']
    },
    {
      id: 'holiday-gifts' as ServiceType,
      name: 'هدايا الأعياد والمناسبات',
      icon: '🎉',
      description: 'هدايا للأعياد الوطنية والدينية',
      price: 'من 120 ريال',
      color: 'from-amber-600 to-orange-600',
      features: ['تشكيلة واسعة', 'أسعار مناسبة', 'توصيل سريع', 'جودة مضمونة']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع المناسبة</h2>
        <p className="text-gray-600">حدد المناسبة لنساعدك في اختيار الهدية المثالية</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  اطلب الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-pink-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-pink-50 rounded-xl p-4 border border-pink-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🌟</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">هدايا مميزة لكل مناسبة</p>
            <p className="text-xs text-gray-600">
              نختار لك أفضل الهدايا مع تغليف فاخر وتوصيل آمن
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
