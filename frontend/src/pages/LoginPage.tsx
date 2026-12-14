import React, { useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { gsap } from '../lib/gsap';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const pageRef = useRef<HTMLDivElement>(null);

  // Animasi masuk halaman login: brand, form, foto, dan teks tampil bertahap.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-login-brand]', { y: -18, opacity: 0, duration: 0.55 })
        .from(
          '[data-login-form] > *',
          { y: 24, opacity: 0, duration: 0.55, stagger: 0.07 },
          '-=0.25'
        )
        .from('[data-login-footer]', { opacity: 0, duration: 0.6 }, '-=0.2');

      gsap.from('[data-login-photo]', {
        opacity: 0,
        scale: 1.08,
        duration: 1.3,
        ease: 'power2.out',
        delay: 0.1,
      });

      gsap.from('[data-login-visual] > *', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.from('[data-login-slider]', { opacity: 0, duration: 0.7, delay: 0.9 });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Email atau kata sandi salah');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={pageRef} className="h-screen w-full overflow-hidden flex flex-col lg:flex-row bg-[#f8fafc] font-sans">
      {/* Kolom Kiri: Form Login */}
      <div className="w-full lg:w-[48%] h-full flex flex-col justify-between p-8 sm:p-10 lg:p-12 relative bg-white lg:bg-[#fafbfc] overflow-y-auto">
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Header / Brand Logo */}
        <div data-login-brand className="relative z-10">
          <div className="flex items-center gap-3">
            <div>
              <img 
                src="/LogoBPS.png"
                alt="Logo BPS" 
                className="w-16 h-14 object-contain flex-shrink-0" 
              />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900 tracking-wider leading-none">
                SIMPATIK
              </h1>
              <p className="text-[11px] font-medium text-slate-500 mt-1 leading-snug">
                Sistem Penjadwalan & Monitoring Kegiatan Statistik<br />
                <span className="text-slate-400">Badan Pusat Statistik Kota Palembang</span>
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Form */}
        <div data-login-form className="relative z-10 my-auto py-4 max-w-md w-full mx-auto">
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Selamat datang
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2e5a] mt-1 tracking-tight">
              Rekan BPS Kota Palembang!
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Masuk untuk mengelola jadwal penugasan kegiatan dan monitoring beban kerja secara terpadu.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Input Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="budi.santoso@bps.go.id"
                  className="w-full text-sm bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#164e9a] focus:border-[#164e9a] transition shadow-2xs"
                />
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4 text-slate-400" />
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Gunakan akun email resmi @bps.go.id atau akun terdaftar
              </p>
            </div>

            {/* Input Kata Sandi */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Kata Sandi <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full text-sm bg-white border rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 transition shadow-2xs pr-11 ${
                    error
                      ? 'border-rose-400 focus:ring-rose-500 focus:border-rose-500'
                      : 'border-slate-300 focus:ring-[#164e9a] focus:border-[#164e9a]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Error Alert Message */}
              {error && (
                <div className="flex items-center gap-1.5 mt-2 text-rose-600 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Remember Me & Lupa Password */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#164e9a] rounded border-slate-300 focus:ring-[#164e9a]"
                />
                <span className="text-xs font-medium text-slate-600">Ingat saya</span>
              </label>

              <button
                type="button"
                onClick={() => setNotice('Silakan hubungi administrator SIMPATIK BPS Kota Palembang untuk reset kata sandi akun Anda.')}
                className="text-xs font-semibold text-slate-500 hover:text-[#164e9a] transition"
              >
                Lupa kata sandi?
              </button>
            </div>

            {/* Tombol Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-[#164e9a] hover:bg-[#123e7b] text-white font-bold rounded-xl shadow-md shadow-[#164e9a]/20 flex items-center justify-center gap-2 text-sm disabled:opacity-60 transition active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memverifikasi...</span>
                  </>
                ) : (
                  <>
                    <span>Masuk</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {notice && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-800"
            >
              <AlertCircle className="mt-0.5 w-4 h-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {/* Hubungi Admin */}
          <div className="mt-8 text-center text-xs text-slate-500">
            Belum punya akun?{' '}
            <span
              onClick={() => setNotice('Pendaftaran akun dikelola langsung oleh Bagian Umum / Admin Sistem BPS Kota Palembang.')}
              className="font-bold text-slate-800 hover:text-[#164e9a] cursor-pointer transition underline underline-offset-2"
            >
              Hubungi admin aplikasi
            </span>
            .
          </div>
        </div>

        {/* Footer Kiri */}
        <div data-login-footer className="relative z-10 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
          <span>Aplikasi Penjadwalan Statistik • BPS Kota Palembang</span>
          <span className="font-mono">v1.0.0</span>
        </div>
      </div>

      {/* Kolom Kanan: Foto Gedung BPS sebagai Latar Penuh */}
      <div className="hidden lg:block lg:w-[52%] relative overflow-hidden bg-black text-white">
        {/* Foto Full-Bleed Menutupi Seluruh Kolom Kanan */}
        <img
          data-login-photo
          src="/gedung-bps-palembang.jpg"
          alt="Gedung BPS Kota Palembang"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
          loading="lazy"
        />

        {/* Lapisan Hitam & Shadow agar Tulisan Terbaca di Atas Foto */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/55 via-black/20 to-black/65" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

        {/* Konten di Atas Foto */}
        <div className="relative z-10 h-full flex flex-col justify-end p-12 pb-28 lg:p-16 lg:pb-32">
          <div data-login-visual className="max-w-md">
            <h3 className="text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Transparan, Akuntabel, &amp; Terintegrasi
            </h3>
            <p className="mt-4 text-sm text-sky-100/95 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
              Mewujudkan penjadwalan terpadu, pemantauan beban kerja proporsional, serta eskalasi kendala statistik yang responsif bagi BPS Kota Palembang.
            </p>
          </div>

          {/* Footer Kanan: Slider Indicator Bar */}
          <div data-login-slider className="absolute bottom-12 left-12 lg:bottom-16 lg:left-16 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-2 rounded-full bg-amber-500 shadow-sm" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
              <span className="w-2 h-2 rounded-full bg-white/30" />
            </div>
            <span className="text-[11px] text-white/60 font-mono">
              BPS Kota Palembang © 2026
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
