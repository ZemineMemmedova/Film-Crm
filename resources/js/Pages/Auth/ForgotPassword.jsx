import { Head, useForm, Link } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import { motion } from 'framer-motion';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4">
            <Head title="Şifrəmi Unutmuşam" />

            <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Logo / Başlıq */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600/10 rounded-2xl mb-4 border border-blue-500/20">
                        <svg className="w-7 h-7 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Şifrəni Bərpa Et</h2>
                    <p className="mt-3 text-xs text-gray-500 font-medium leading-relaxed px-4">
                        Şifrənizi unutmusunuz? Problem deyil. Email ünvanınızı qeyd edin və biz sizə yeni şifrə təyin etmək üçün link göndərək.
                    </p>
                </div>

                {status && (
                    <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
                        <p className="text-sm font-bold text-green-500">{status}</p>
                    </div>
                )}

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                    <div className="mb-6">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                            Email Ünvanınız
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            placeholder="mail@example.com"
                            autoFocus
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    <button
                        disabled={processing}
                        className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                            ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Göndərilir...' : 'Bərpa Linkini Göndər'}
                    </button>

                    <div className="mt-8 text-center">
                        <Link 
                            href={route('login')} 
                            className="text-[10px] font-black uppercase text-gray-600 hover:text-white transition-colors tracking-widest"
                        >
                            ← Giriş Səhifəsinə Qayıt
                        </Link>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}