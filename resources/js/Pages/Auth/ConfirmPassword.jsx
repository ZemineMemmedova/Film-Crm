import { useEffect } from 'react';
import InputError from '@/Components/InputError';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4">
            <Head title="Şifrəni Təsdiqlə" />

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                {/* Logo / Başlıq */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600/20 rounded-xl mb-4 border border-blue-500/30">
                        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Təhlükəsizlik</h2>
                    <p className="mt-2 text-sm text-gray-500 font-medium">
                        Bu, tətbiqin təhlükəsiz sahəsidir. Davam etməzdən əvvəl şifrənizi təsdiqləyin.
                    </p>
                </div>

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                    <div>
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                            Şifrəniz
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="w-full bg-black/20 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-gray-700"
                            placeholder="••••••••"
                            autoFocus
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    <div className="mt-8">
                        <button
                            disabled={processing}
                            className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-sm transition-all duration-300
                                ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                        >
                            {processing ? 'Təsdiqlənir...' : 'Təsdiq Et'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}