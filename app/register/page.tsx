'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '../../components/AuthFormWrapper';
import SocialAuth from '../../components/SocialAuth';
import { toast } from 'react-toastify';

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
};

const DEFAULT_CAPTCHA = 'AbCdEf';

const RegisterPage = () => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>();
  const [captchaValue, setCaptchaValue] = useState('');

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Konfirmasi password tidak cocok', { theme: 'dark' });
      return;
    }

    if (captchaValue !== DEFAULT_CAPTCHA) {
      toast.error('Captcha salah!', { theme: 'dark' });
      return;
    }

    toast.success('Register Berhasil!', { theme: 'dark', position: 'top-right' });
    router.push('/auth/login');
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full text-black">
        
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">
            Username <span className="text-gray-400 text-xs">(Wajib diisi)</span>
          </label>
          <input
            {...register('username', { required: 'Username wajib diisi' })}
            className={`w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukan nama"
          />
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            {...register('email', { required: 'Email wajib diisi' })}
            className={`w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukan email"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Nomor Telepon</label>
          <input
            type="tel"
            {...register('nomorTelp', { required: 'Nomor telepon wajib diisi' })}
            onInput={(e) => e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            placeholder="Masukkan nomor telepon"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            {...register('password', { required: 'Password wajib diisi' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            placeholder="Masukkan password"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Konfirmasi Password</label>
          <input
            type="password"
            {...register('confirmPassword', { required: 'Konfirmasi wajib diisi' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            placeholder="Ulangi password"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">Captcha:</span>
            <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1 rounded select-none">
              {DEFAULT_CAPTCHA}
            </span>
          </div>
          <input
            type="text"
            onChange={(e) => setCaptchaValue(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
            placeholder="Masukkan captcha"
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-lg hover:bg-blue-700 transition-all shadow-md">
          Register
        </button>

        <SocialAuth />

        <p className="text-center text-sm text-gray-600 mt-4">
          Sudah punya akun? <Link href="/auth/login" className="text-blue-600 font-bold hover:underline">Login</Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
};

export default RegisterPage;