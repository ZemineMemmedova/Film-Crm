import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import { motion } from 'framer-motion';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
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
        post(route('register'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4 selection:bg-blue-500/30">
            <Head title="Qeydiyyat | Film CRM" />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Başlıq Hissəsi */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600/10 rounded-2xl mb-4 border border-blue-500/20">
                        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Yeni Hesab</h2>
                    <p className="mt-2 text-xs text-gray-500 font-medium">Sistemə daxil olmaq üçün qeydiyyatdan keçin</p>
                </div>

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl backdrop-blur-sm">
                    {/* Ad Soyad */}
                    <div className="mb-5">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Ad və Soyad</label>
                        <input
                            type="text"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Məs: Əli Məmmədov"
                            required
                        />
                        <InputError message={errors.name} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Email */}
                    <div className="mb-5">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Email Ünvanı</label>
                        <input
                            type="email"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="nümunə@mail.com"
                            required
                        />
                        <InputError message={errors.email} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Şifrə */}
                    <div className="mb-5">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Şifrə</label>
                        <input
                            type="password"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Şifrə Təkrarı */}
                    <div className="mb-8">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">Şifrəni Təsdiqlə</label>
                        <input
                            type="password"
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                        <InputError message={errors.password_confirmation} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    {/* Qeydiyyat Düyməsi */}
                    <button
                        disabled={processing}
                        className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-sm transition-all duration-300
                            ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Gözləyin...' : 'Qeydiyyatı Tamamla'}
                    </button>

                    {/* Giriş Linki */}
                    <p className="text-center mt-8 text-[10px] font-black uppercase text-gray-600 tracking-widest">
                        Artıq hesabın var? <Link href={route('login')} className="text-blue-500 hover:text-white transition-colors underline underline-offset-4 decoration-2 ml-1">Daxil ol</Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
}