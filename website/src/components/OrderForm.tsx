import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    phoneNumber: '',
    details: '',
    problemDescription: '',
    urgencyLevel: '',
    specialRequests: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'birthday-gifts' ? 'هدايا أعياد الميلاد' : 
    serviceType === 'wedding-gifts' ? 'هدايا الزواج' : 
    serviceType === 'graduation-gifts' ? 'هدايا التخرج' :
    serviceType === 'baby-gifts' ? 'هدايا المواليد' :
    'هدايا الأعياد';

  const serviceIcon = 
    serviceType === 'birthday-gifts' ? '🎂' : 
    serviceType === 'wedding-gifts' ? '💍' : 
    serviceType === 'graduation-gifts' ? '🎓' :
    serviceType === 'baby-gifts' ? '👶' :
    '🎉';

  const urgencyLevels = ['توصيل عادي', 'توصيل سريع', 'توصيل فوري', 'توصيل VIP'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الهدية
    if (serviceType === 'birthday-gifts') {
      basePrice = 150;
      if (formData.urgencyLevel === 'توصيل سريع') basePrice = 200;
      if (formData.urgencyLevel === 'توصيل فوري') basePrice = 280;
      if (formData.urgencyLevel === 'توصيل VIP') basePrice = 350;
    } else if (serviceType === 'wedding-gifts') {
      basePrice = 300;
      if (formData.urgencyLevel === 'توصيل سريع') basePrice = 380;
      if (formData.urgencyLevel === 'توصيل فوري') basePrice = 480;
      if (formData.urgencyLevel === 'توصيل VIP') basePrice = 580;
    } else if (serviceType === 'graduation-gifts') {
      basePrice = 200;
      if (formData.urgencyLevel === 'توصيل سريع') basePrice = 270;
      if (formData.urgencyLevel === 'توصيل فوري') basePrice = 350;
      if (formData.urgencyLevel === 'توصيل VIP') basePrice = 420;
    } else if (serviceType === 'baby-gifts') {
      basePrice = 180;
      if (formData.urgencyLevel === 'توصيل سريع') basePrice = 230;
      if (formData.urgencyLevel === 'توصيل فوري') basePrice = 300;
      if (formData.urgencyLevel === 'توصيل VIP') basePrice = 380;
    } else if (serviceType === 'holiday-gifts') {
      basePrice = 120;
      if (formData.urgencyLevel === 'توصيل سريع') basePrice = 170;
      if (formData.urgencyLevel === 'توصيل فوري') basePrice = 230;
      if (formData.urgencyLevel === 'توصيل VIP') basePrice = 300;
    }
    
    // إضافة ضريبة القيمة المضافة 15%
    const totalPrice = basePrice * 1.15;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  // حساب السعر عند تغيير نوع التوصيل
  useEffect(() => {
    if (formData.urgencyLevel) {
      calculatePrice();
    }
  }, [formData.urgencyLevel, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.urgencyLevel || !formData.phoneNumber) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.phoneNumber.length < 10) {
      alert('الرجاء إدخال رقم جوال صحيح');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      phoneNumber: formData.phoneNumber,
      details: formData.details || `${serviceName} - ${formData.urgencyLevel}`,
      problemDescription: formData.problemDescription,
      urgencyLevel: formData.urgencyLevel,
      specialRequests: formData.specialRequests,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{serviceIcon}</span>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600">اطلب هديتك المميزة الآن</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* وصف الهدية المطلوبة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">وصف الهدية المطلوبة *</label>
          <textarea
            required
            value={formData.problemDescription}
            onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
            placeholder="مثال: باقة هدايا فاخرة لصديقة، هدية زواج راقية للعروسين، هدية تخرج مميزة..."
            rows={3}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none resize-none"
          />
        </div>

        {/* نوع التوصيل */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نوع التوصيل *</label>
          <select
            required
            value={formData.urgencyLevel}
            onChange={(e) => setFormData({ ...formData, urgencyLevel: e.target.value })}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none"
          >
            <option value="">اختر نوع التوصيل</option>
            {urgencyLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-2">
            * التوصيل الفوري متوفر داخل الرياض فقط
          </p>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none"
            />
          </div>
        </div>

        {/* العنوان */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">عنوان التوصيل *</label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: حي النرجس، شارع التحلية، الرياض"
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none"
          />
        </div>

        {/* رقم الجوال */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">رقم الجوال *</label>
          <input
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="05XXXXXXXX"
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none"
          />
        </div>

        {/* ملاحظات إضافية */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">ملاحظات إضافية (اختياري)</label>
          <textarea
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            placeholder="مثال: إضافة بطاقة تهنئة، لون تغليف معين، رسالة خاصة..."
            rows={3}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-pink-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">نوع الهدية:</span>
                <span className="text-gray-800">{serviceName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">نوع التوصيل:</span>
                <span className="text-gray-800">{formData.urgencyLevel}</span>
              </div>
              <div className="border-t border-pink-300 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-800">الإجمالي (شامل الضريبة 15%):</span>
                  <span className="text-pink-700 text-lg">{formData.price} ريال</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                * السعر يشمل: الهدية + التغليف الفاخر + بطاقة التهنئة + التوصيل
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.urgencyLevel || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.urgencyLevel && formData.price > 0
                ? 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الطلب
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💰</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً عند الاستلام
              </p>
              <p className="text-xs text-gray-600 mt-1">
                قريباً سنضيف طرق دفع إلكترونية آمنة
              </p>
            </div>
          </div>
        </div>

        {/* ملاحظة التغليف */}
        <div className="bg-pink-50 border border-pink-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">🎀</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>تغليف فاخر مجاني</strong>
              </p>
              <p className="text-xs text-gray-600 mt-1">
                جميع الهدايا تأتي مع تغليف أنيق وبطاقة تهنئة مجانية
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
