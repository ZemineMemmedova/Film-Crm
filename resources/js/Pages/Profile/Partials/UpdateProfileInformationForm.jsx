import InputError from '@/Components/InputError';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';

export default function UpdateProfileInformation({ mustVerifyEmail, status, className = '' }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                    Profil <span className="text-blue-500 font-black">Məlumatları</span>
                </h2>
                <p className="mt-2 text-sm text-gray-400 font-medium">
                    Hesabınızın profil məlumatlarını və email ünvanını yeniləyin.
                </p>
            </header>

            <form onSubmit={submit} className="mt-8 space-y-6">
                {/* Ad Bölməsi */}
                <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                        Ad Soyad
                    </label>
                    <input
                        id="name"
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoComplete="name"
                    />
                    <InputError className="mt-2 text-xs font-bold text-red-500" message={errors.name} />
                </div>

                {/* Email Bölməsi */}
                <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                        Email Ünvanı
                    </label>
                    <input
                        id="email"
                        type="email"
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError className="mt-2 text-xs font-bold text-red-500" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl">
                        <p className="text-sm text-yellow-500 font-medium leading-relaxed">
                            Email ünvanınız təsdiqlənməyib.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="block mt-1 underline text-yellow-400 hover:text-yellow-300 transition-colors"
                            >
                                Təsdiq linkini yenidən göndərmək üçün bura klikləyin.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-3 text-xs font-bold text-green-500 uppercase tracking-wider">
                                Yeni təsdiq linki email ünvanınıza göndərildi.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <button
                        disabled={processing}
                        className={`px-8 py-3 rounded-xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                            ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Gözləyin...' : 'Yadda Saxla'}
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs font-black uppercase italic text-green-500 tracking-widest">
                            Yadda saxlanıldı
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}