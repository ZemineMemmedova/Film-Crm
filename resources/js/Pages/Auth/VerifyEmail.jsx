import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <div className="min-h-screen bg-[#08090f] flex items-center justify-center p-4">
            <Head title="Email Təsdiqi" />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* İkon və Başlıq */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/10 rounded-2xl mb-4 border border-blue-500/20">
                        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Emailinizi Təsdiqləyin</h2>
                    <p className="mt-4 text-xs text-gray-500 font-medium leading-relaxed px-2">
                        Qeydiyyatdan keçdiyiniz üçün təşəkkürlər! Başlamazdan əvvəl, sizə göndərdiyimiz linkə klikləyərək email ünvanınızı təsdiqləyə bilərsiniz? Əgər email gəlməyibsə, yenidən göndərə bilərik.
                    </p>
                </div>

                {status === 'verification-link-sent' && (
                    <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
                        <p className="text-sm font-bold text-green-500">
                            Qeydiyyat zamanı qeyd etdiyiniz ünvana yeni təsdiq linki göndərildi.
                        </p>
                    </div>
                )}

                <form onSubmit={submit} className="bg-[#11131f] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl">
                    <div className="flex flex-col gap-4">
                        <button
                            disabled={processing}
                            className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                                ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                        >
                            {processing ? 'Göndərilir...' : 'Təsdiq Linkini Yenidən Göndər'}
                        </button>

                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-[10px] font-black uppercase text-gray-600 hover:text-red-500 transition-colors tracking-[0.2em] mt-2"
                        >
                            Çıxış Et
                        </Link>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}