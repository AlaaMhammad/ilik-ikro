interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🎁</span>
            <h3 className="text-white">هل تحتاج مساعدة؟</h3>
          </div>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك في اختيار الهدية المثالية لكل مناسبة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555789123" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555789123" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                كيف أطلب هدية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الهدية من خلال الضغط على زر "اختر هدية" في الشريط السفلي، ثم اختيار نوع المناسبة (عيد ميلاد، زواج، تخرج، مولود، أو عيد) وملء تفاصيل الطلب والموعد المناسب للتوصيل.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                ما هي أنواع الهدايا المتوفرة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نوفر 5 فئات رئيسية: هدايا أعياد الميلاد (باقات متنوعة)، هدايا الزواج (راقية وفاخرة)، هدايا التخرج (قيمة ومميزة)، هدايا المواليد (آمنة وجميلة)، وهدايا الأعياد (تشكيلة واسعة).
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل 24 ساعة من موعد التوصيل دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الاستلام. السعر النهائي يشمل الهدية + التغليف الفاخر + بطاقة التهنئة + التوصيل بالإضافة لضريبة القيمة المضافة 15%.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                كم يستغرق التوصيل؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                مدة التوصيل تختلف حسب النوع: التوصيل العادي (1-3 أيام)، التوصيل السريع (24 ساعة)، التوصيل الفوري (2-4 ساعات - داخل الرياض فقط)، والتوصيل VIP (يحدد حسب الطلب).
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                هل التغليف مجاني؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع الهدايا تأتي مع تغليف فاخر وبطاقة تهنئة مجانية. يمكنك أيضاً طلب رسالة مخصصة على البطاقة بدون رسوم إضافية.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 border border-pink-100">
                هل يمكن تخصيص الهدية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، نوفر خدمة تخصيص الهدايا مثل إضافة اسم المستلم، رسالة خاصة، واختيار ألوان التغليف المفضلة. فقط أضف ملاحظاتك عند الطلب.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@ilikikro.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 789 123</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="http://ilikikro.shop/" target="_blank" rel="noopener noreferrer" className="text-pink-700 hover:text-pink-800 hover:underline">
                  ilikikro.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-pink-50 rounded-xl p-4 border border-pink-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🕐</span>
            <h3 className="text-gray-800">ساعات العمل</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">9:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">2:00 م - 10:00 م</span>
            </div>
            <div className="pt-2 border-t border-pink-200">
              <p className="text-xs text-pink-800">
                <strong>ملاحظة:</strong> الطلبات متاحة على مدار الساعة عبر التطبيق
              </p>
            </div>
          </div>
        </div>

        {/* Special Features */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">✨</span>
            <h3 className="text-gray-800">مميزات خاصة</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-pink-500">✓</span>
              <span>تتبع الطلب مباشرة عبر التطبيق</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pink-500">✓</span>
              <span>إشعارات تحديث الطلب لحظة بلحظة</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pink-500">✓</span>
              <span>إمكانية إعادة طلب هدية سابقة بنقرة واحدة</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-pink-500">✓</span>
              <span>ضمان رضا العميل 100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
