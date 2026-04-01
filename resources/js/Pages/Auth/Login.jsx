import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4 selection:bg-blue-500/30">
            <Head title="Giriş | Film CRM" />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo və Başlıq */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20 mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">Film CRM</h1>
                    <p className="text-gray-500 mt-2 text-sm font-medium">Sistemə daxil olmaq üçün məlumatlarınızı yazın</p>
                </div>

                {status && <div className="mb-4 font-medium text-sm text-green-500 bg-green-500/10 p-3 rounded-xl border border-green-500/20 text-center">{status}</div>}

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl backdrop-blur-sm">
                    {/* Email */}
                    <div className="mb-6">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Email Ünvanı</label>
                        <input
                            type="email"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="nümunə@mail.com"
                        />
                        <InputError message={errors.email} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Şifrə */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2 ml-1">
                            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Şifrə</label>
                            {canResetPassword && (
                                <Link href={route('password.request')} className="text-[9px] font-black uppercase text-blue-500 hover:text-blue-400 transition-colors">Şifrəni unutmusan?</Link>
                            )}
                        </div>
                        <input
                            type="password"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Məni Xatırla */}
                    <div className="flex items-center mb-8 ml-1">
                        <label className="flex items-center cursor-pointer group">
                            <Checkbox
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="bg-black/40 border-white/10 rounded-md text-blue-600 focus:ring-0"
                            />
                            <span className="ml-2 text-xs font-bold text-gray-500 group-hover:text-gray-400 transition-colors">Məni xatırla</span>
                        </label>
                    </div>

                    {/* Daxil Ol Düyməsi */}
                    <button
                        disabled={processing}
                        className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2
                            ${processing ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Gözləyin...' : 'Daxil Ol'}
                        {!processing && <span>→</span>}
                    </button>

                    {/* Qeydiyyat Linki */}
                    <p className="text-center mt-8 text-xs font-bold text-gray-600">
                        Hesabınız yoxdur? <Link href={route('register')} className="text-blue-500 hover:text-blue-400 ml-1 underline decoration-2 underline-offset-4">Qeydiyyatdan keçin</Link>
                    </p>
                </form>

                {/* Footer Notu */}
                <div className="text-center mt-10">
                    <p className="text-[10px] font-black uppercase text-gray-700 tracking-[0.3em]">Film CRM © 2026</p>
                </div>
            </motion.div>
        </div>
    );
}