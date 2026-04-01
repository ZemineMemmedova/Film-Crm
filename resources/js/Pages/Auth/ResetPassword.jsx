import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import { motion } from 'framer-motion';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4">
            <Head title="Şifrəni Yenilə" />

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                {/* Başlıq Hissəsi */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600/10 rounded-2xl mb-4 border border-blue-500/20">
                        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04a11.357 11.357 0 00-1.018 4.444c0 4.635 2.646 8.644 6.523 10.62a12.067 12.067 0 0010.19 0c3.877-1.976 6.523-5.985 6.523-10.62a11.357 11.357 0 00-1.018-4.444z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Şifrəni Yenilə</h2>
                    <p className="mt-2 text-xs text-gray-500 font-medium">Lütfən, yeni təhlükəsiz şifrənizi daxil edin</p>
                </div>

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                    {/* Email (Oxunaqlı amma dəyişilməz) */}
                    <div className="mb-5">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest text-left">Email Ünvanı</label>
                        <input
                            type="email"
                            className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-gray-400 cursor-not-allowed"
                            value={data.email}
                            readOnly
                        />
                    </div>

                    {/* Yeni Şifrə */}
                    <div className="mb-5 text-left">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Yeni Şifrə</label>
                        <input
                            type="password"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.password}
                            autoFocus
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Şifrə Təsdiqi */}
                    <div className="mb-8 text-left">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Şifrəni Təsdiqlə</label>
                        <input
                            type="password"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password_confirmation} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Düymə */}
                    <button
                        disabled={processing}
                        className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                            ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Yenilənir...' : 'Şifrəni Təsdiqlə'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}