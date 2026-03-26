'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
}

const DEFAULT_CAPTCHA = 'AbCdEf';

const LoginPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    captchaInput: ''
  });
  
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Partial<LoginFormData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Partial<LoginFormData> = {};

    if (!formData.email.trim()) newErrors.email = 'Email tidak boleh kosong';
    if (!formData.password.trim()) newErrors.password = 'Password tidak boleh kosong';
    
    if (!formData.captchaInput.trim()) {
      newErrors.captchaInput = 'Captcha belum diisi';
    } else if (formData.captchaInput !== DEFAULT_CAPTCHA) {
      newErrors.captchaInput = 'Captcha salah';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Cek kembali data Anda!', { theme: 'dark', position: 'top-right' });
      return;
    }
    toast.success('Login Berhasil!', { theme: 'dark', position: 'top-right' });
    router.push('/home');
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-5 w-full text-black">
        <div className="space-y-1 text-left">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            name="email"
            type="text" 
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border transition-all outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Masukan email"
          />
          {errors.email && <p className="text-red-500 text-xs italic">{errors.email}</p>}
        </div>

        <div className="space-y-1 text-left">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border transition-all outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Masukan password"
          />
          {errors.password && <p className="text-red-500 text-xs italic">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer select-none">
              Ingat Saya
            </label>
          </div>

          <Link href="#" className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
            Forgot Password?
          </Link>
        </div>

        <div className="space-y-2 text-left">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">Captcha:</span>
            <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded select-none border border-gray-200">
              {DEFAULT_CAPTCHA}
            </span>
          </div>
          <input
            name="captchaInput"
            type="text"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border transition-all outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.captchaInput ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Masukan captcha"
          />
          {errors.captchaInput && <p className="text-red-500 text-xs italic">{errors.captchaInput}</p>}
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transform transition-all active:scale-95"
        >
          Sign In
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Tidak punya akun? <Link href="/auth/register" className="text-blue-600 font-bold hover:underline">Daftar</Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
};

export default LoginPage;