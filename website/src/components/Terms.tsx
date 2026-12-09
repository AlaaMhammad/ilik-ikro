interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
            <p className="text-sm text-pink-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-pink-800 mt-2">
              مرحباً بك في ilik ikro. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق ilik ikro، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              ilik ikro هو تطبيق لطلب وتوصيل الهدايا المميزة للمناسبات في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>هدايا أعياد الميلاد</li>
              <li>هدايا الزواج والخطوبة</li>
              <li>هدايا التخرج</li>
              <li>هدايا المواليد</li>
              <li>هدايا الأعياد والمناسبات الوطنية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الطلب والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الطلب:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الطلب المطلوبة بدقة</li>
                <li>الطلب يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي طلب</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الطلب</li>
                <li>الأسعار تشمل الهدية + التغليف + البطاقة + التوصيل</li>
                <li>جميع الأسعار تشمل ضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند الاستلام</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 24 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>6-24 ساعة:</strong> رسوم إلغاء 50 ريال</li>
              <li><strong>أقل من 6 ساعات:</strong> رسوم إلغاء 100 ريال</li>
              <li><strong>عدم التواجد:</strong> تُحتسب رسوم التوصيل كاملة</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، لا توجد أي رسوم</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. التوصيل</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>التوصيل الفوري متاح داخل الرياض فقط</li>
              <li>التوصيل العادي يستغرق 1-3 أيام عمل</li>
              <li>التوصيل السريع يستغرق 24 ساعة</li>
              <li>يجب التواجد في عنوان التوصيل في الوقت المحدد</li>
              <li>نوفر خدمة تتبع الطلب لمعرفة موقع التوصيل</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. جودة الهدايا</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نضمن جودة عالية لجميع الهدايا</li>
              <li>جميع المنتجات يتم فحصها قبل التغليف</li>
              <li>التغليف الفاخر مضمون ومجاني</li>
              <li>يمكن طلب بطاقة تهنئة خاصة برسالة مخصصة</li>
              <li>في حالة وجود أي مشكلة، يرجى الاتصال بنا فوراً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نحن غير مسؤولين عن التأخير بسبب ظروف خارجة عن إرادتنا</li>
              <li>بعض الهدايا قد تختلف قليلاً عن الصور المعروضة</li>
              <li>المستلم مسؤول عن فحص الهدية عند الاستلام</li>
              <li>لا نتحمل مسؤولية رفض المستلم للهدية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الاستبدال والاسترجاع</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يمكن استبدال الهدية خلال 48 ساعة من الاستلام</li>
              <li>الهدية يجب أن تكون في حالتها الأصلية مع التغليف</li>
              <li>لا يمكن استرجاع الهدايا المخصصة أو الشخصية</li>
              <li>رسوم الاستبدال قد تطبق حسب الحالة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. خدمة العملاء</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نوفر خدمة عملاء من 9 صباحاً حتى 10 مساءً</li>
              <li>يمكنك التواصل معنا عبر التطبيق أو الهاتف</li>
              <li>نلتزم بالرد على جميع الاستفسارات خلال 24 ساعة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@ilikikro.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 789 123</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> http://ilikikro.shop/</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              ilik ikro - جميع الحقوق محفوظة © 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
