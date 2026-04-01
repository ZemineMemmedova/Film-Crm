import InputError from '@/Components/InputError';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';
import { Transition } from '@headlessui/react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }
                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                    Şifrəni <span className="text-blue-500">Yenilə</span>
                </h2>
                <p className="mt-2 text-sm text-gray-500 font-medium leading-relaxed">
                    Hesabınızın təhlükəsizliyini təmin etmək üçün uzun və təsadüfi şifrədən istifadə etdiyinizə əmin olun.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-8 space-y-6">
                {/* Cari Şifrə */}
                <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                        Cari Şifrə
                    </label>
                    <input
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        type="password"
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                        autoComplete="current-password"
                    />
                    <InputError message={errors.current_password} className="mt-2 text-xs font-bold text-red-500" />
                </div>

                {/* Yeni Şifrə */}
                <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                        Yeni Şifrə
                    </label>
                    <input
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        type="password"
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                        autoComplete="new-password"
                    />
                    <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                </div>

                {/* Şifrə Təsdiqi */}
                <div>
                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                        Yeni Şifrənin Təsdiqi
                    </label>
                    <input
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        type="password"
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                        autoComplete="new-password"
                    />
                    <InputError message={errors.password_confirmation} className="mt-2 text-xs font-bold text-red-500" />
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <button
                        disabled={processing}
                        className={`px-8 py-3 rounded-xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                            ${processing ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'}`}
                    >
                        {processing ? 'Yenilənir...' : 'Şifrəni Yadda Saxla'}
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs font-black uppercase italic text-green-500 tracking-widest">
                            Yeniləndi
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}