import { useState } from 'react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-purple-700 flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <div className="inline-block bg-pink-100 p-4 rounded-full mb-4">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-gray-800 mb-2">تم الإرسال بنجاح</h2>
            <p className="text-gray-600">
              تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني
            </p>
          </div>
          <button
            onClick={onBack}
            className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-xl py-4 transition-all"
          >
            العودة لتسجيل الدخول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-600 via-rose-600 to-purple-700 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <button
          onClick={onBack}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-6xl shadow-lg">
              🎁
            </div>
          </div>
          <h2 className="text-gray-800 mb-2">نسيت كلمة المرور؟</h2>
          <p className="text-gray-600">أدخل بريدك الإلكتروني لاستعادة كلمة المرور</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-pink-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-xl py-4 transition-all shadow-md hover:shadow-lg"
          >
            إرسال رابط الاستعادة
          </button>
        </form>
      </div>
    </div>
  );
}