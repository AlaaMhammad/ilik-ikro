import { useState } from 'react';
import { Article1, Article2, Article3 } from './BlogArticles';

interface LandingPageProps {
  onLogin: () => void;
  onSignUp: () => void;
}

export function LandingPage({ onLogin, onSignUp }: LandingPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const testimonials = [
    {
      name: 'فاطمة أحمد',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تطبيق رائع! وفر علي الكثير من الوقت في اختيار الهدايا المناسبة. الخدمة ممتازة والتوصيل سريع جداً.',
      date: '2024-12-20'
    },
    {
      name: 'محمد سعيد',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استخدمت التطبيق لطلب هدية زواج لصديقي، جودة الهدايا ممتازة والتغليف احترافي. أنصح الجميع بتجربته!',
      date: '2024-12-15'
    },
    {
      name: 'نورة خالد',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل تطبيق لطلب الهدايا! التصنيفات واضحة والأسعار مناسبة. طلبت هدية تخرج وكانت في غاية الروعة.',
      date: '2024-12-10'
    },
    {
      name: 'عبدالله محمود',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة العملاء متميزة والتطبيق سهل الاستخدام. طلبت هدية عيد ميلاد لوالدتي وكانت في المستوى المطلوب.',
      date: '2024-12-05'
    },
    {
      name: 'ريم عبدالرحمن',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تجربة رائعة من البداية للنهاية. الهدايا متنوعة والجودة عالية. سأستخدمه لكل مناسباتي القادمة.',
      date: '2024-11-30'
    },
    {
      name: 'سلطان العتيبي',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق يوفر حلول مبتكرة للهدايا. استخدمته عدة مرات ودائماً النتيجة مرضية. شكراً لفريق العمل!',
      date: '2024-11-25'
    }
  ];

  const blogArticles = [
    {
      id: 1,
      title: 'كيف نبني تطبيقات ويب حديثة باستخدام React و TypeScript',
      excerpt: 'دليل شامل لبناء تطبيقات ويب متطورة باستخدام أحدث التقنيات التي نستخدمها في Hoska Dev',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      author: 'فريق Hoska Dev',
      date: '2024-12-25',
      readTime: '10 دقائق'
    },
    {
      id: 2,
      title: 'أفضل ممارسات تطوير التطبيقات الحديثة مع Hoska Dev',
      excerpt: 'تعرف على المنهجيات والأدوات التي نستخدمها في Hoska Dev لبناء تطبيقات عالية الجودة',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
      author: 'فريق Hoska Dev',
      date: '2024-12-20',
      readTime: '12 دقيقة'
    },
    {
      id: 3,
      title: 'تحسين أداء تطبيقات الويب: خبرات من Hoska Dev',
      excerpt: 'استراتيجيات وتقنيات متقدمة لتحسين أداء التطبيقات التي نطبقها في مشاريع Hoska Dev',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
      author: 'فريق Hoska Dev',
      date: '2024-12-15',
      readTime: '15 دقيقة'
    }
  ];

  if (selectedArticle !== null) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <header className="bg-gradient-to-r from-pink-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setSelectedArticle(null)}
              className="flex items-center gap-2 hover:bg-white/10 px-4 py-2 rounded-lg transition-all"
            >
              <span>←</span>
              <span>العودة للمدونة</span>
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎁</span>
              <span>ilik ikro</span>
            </div>
          </div>
        </header>

        <article className="max-w-4xl mx-auto px-4 py-12">
          {selectedArticle === 1 && <Article1 />}
          {selectedArticle === 2 && <Article2 />}
          {selectedArticle === 3 && <Article3 />}
        </article>

        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-gray-400">تم التطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300">Hoska Dev</a></p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🎁</span>
            <span className="text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">ilik ikro</span>
          </div>
          
          <div className="hidden md:flex gap-6">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-pink-600 transition-colors">الرئيسية</button>
            <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-pink-600 transition-colors">المميزات</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-pink-600 transition-colors">آراء العملاء</button>
            <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-pink-600 transition-colors">التحميل</button>
            <button onClick={() => scrollToSection('blog')} className="text-gray-700 hover:text-pink-600 transition-colors">المدونة</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-pink-600 transition-colors">اتصل بنا</button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onLogin}
              className="px-6 py-2 text-pink-600 border border-pink-600 rounded-lg hover:bg-pink-50 transition-all"
            >
              تسجيل الدخول
            </button>
            <button
              onClick={onSignUp}
              className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              إنشاء حساب
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                هدايا مميزة لكل المناسبات
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                اكتشف أفضل الهدايا لأعياد الميلاد، الزواج، التخرج، المواليد والأعياد. نوفر لك تجربة سلسة وسريعة لاختيار الهدية المثالية.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={onSignUp}
                  className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  ابدأ الآن
                </button>
                <button
                  onClick={() => scrollToSection('features')}
                  className="px-8 py-4 bg-white text-pink-600 border border-pink-600 rounded-xl hover:bg-pink-50 transition-all"
                >
                  اكتشف المزيد
                </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl shadow-2xl flex items-center justify-center text-9xl transform hover:scale-105 transition-transform">
                🎁
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-800">مميزات التطبيق</h2>
            <p className="text-xl text-gray-600">لماذا تختار ilik ikro لهداياك؟</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">🎂</div>
              <h3 className="text-2xl mb-3 text-gray-800">هدايا أعياد الميلاد</h3>
              <p className="text-gray-600">باقات متنوعة ومميزة لجعل عيد الميلاد لا يُنسى</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">💍</div>
              <h3 className="text-2xl mb-3 text-gray-800">هدايا الزواج</h3>
              <p className="text-gray-600">هدايا فاخرة للعروسين في أجمل يوم بحياتهم</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl mb-3 text-gray-800">هدايا التخرج</h3>
              <p className="text-gray-600">احتفل بنجاح المتخرجين بهدايا تذكارية رائعة</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">👶</div>
              <h3 className="text-2xl mb-3 text-gray-800">هدايا المواليد</h3>
              <p className="text-gray-600">باقات خاصة للترحيب بالمواليد الجدد</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl mb-3 text-gray-800">هدايا الأعياد</h3>
              <p className="text-gray-600">هدايا مميزة لجميع المناسبات والأعياد</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">🚚</div>
              <h3 className="text-2xl mb-3 text-gray-800">توصيل سريع</h3>
              <p className="text-gray-600">توصيل للمنزل في الوقت المحدد وبأمان</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-800">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن تجربتهم؟</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full" />
                  <div>
                    <h4 className="text-lg text-gray-800">{testimonial.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-500">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">{testimonial.text}</p>
                <p className="text-sm text-gray-400">{testimonial.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl mb-4">حمّل التطبيق الآن</h2>
          <p className="text-xl mb-12 opacity-90">متوفر قريباً على متاجر التطبيقات</p>
          
          <div className="flex justify-center gap-6 mb-8 flex-wrap">
            <div className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="text-4xl">📱</span>
                <div className="text-right">
                  <p className="text-sm opacity-80">متوفر على</p>
                  <p className="text-xl">App Store</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🤖</span>
                <div className="text-right">
                  <p className="text-sm opacity-80">متوفر على</p>
                  <p className="text-xl">Google Play</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-lg opacity-80">أو استخدم النسخة التجريبية الآن</p>
          <button
            onClick={onSignUp}
            className="mt-6 px-8 py-4 bg-white text-pink-600 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            جرب النسخة التجريبية
          </button>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-800">مدونة التقنية</h2>
            <p className="text-xl text-gray-600">مقالات تقنية من فريق Hoska Dev</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogArticles.map((article) => (
              <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl mb-3 text-gray-800">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{article.author}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <button
                    onClick={() => setSelectedArticle(article.id)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    اقرأ المزيد
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-800">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على استفساراتك</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            {formSubmitted ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl mb-2 text-gray-800">شكراً لتواصلك!</h3>
                <p className="text-gray-600">سنرد عليك في أقرب وقت ممكن</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">الاسم</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
                    placeholder="أدخل اسمك"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">الرسالة</label>
                  <textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:outline-none resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🎁</span>
                <span className="text-xl">ilik ikro</span>
              </div>
              <p className="text-gray-400">هدايا مميزة لكل المناسبات</p>
            </div>

            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-gray-400 hover:text-white transition-colors">الرئيسية</button>
                <button onClick={() => scrollToSection('features')} className="block text-gray-400 hover:text-white transition-colors">المميزات</button>
                <button onClick={() => scrollToSection('testimonials')} className="block text-gray-400 hover:text-white transition-colors">آراء العملاء</button>
                <button onClick={() => scrollToSection('blog')} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
              </div>
            </div>

            <div>
              <h4 className="text-lg mb-4">اتصل بنا</h4>
              <div className="space-y-2 text-gray-400">
                <p>📧 info@ilikikro.shop</p>
                <p>📱 +966 50 123 4567</p>
                <p>📍 الرياض، المملكة العربية السعودية</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg mb-4">تابعنا</h4>
              <div className="flex gap-4">
                <a href="#" className="text-2xl hover:text-pink-400 transition-colors">📘</a>
                <a href="#" className="text-2xl hover:text-pink-400 transition-colors">📷</a>
                <a href="#" className="text-2xl hover:text-pink-400 transition-colors">🐦</a>
                <a href="#" className="text-2xl hover:text-pink-400 transition-colors">💼</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 ilik ikro. جميع الحقوق محفوظة | 
              تم التطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300 transition-colors">Hoska Dev</a>
            </p>
            <div className="mt-4 flex justify-center gap-6 text-sm text-gray-500 flex-wrap">
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">🌐 موقع Hoska Dev</a>
              <a href="https://www.facebook.com/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">📘 Facebook</a>
              <a href="https://www.instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">📷 Instagram</a>
              <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">🐦 Twitter</a>
              <a href="https://www.linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">💼 LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
