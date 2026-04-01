import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        // Əsas Arxa Fon: Tünd Göy/Qara tonu
        <div className="min-h-screen bg-[#0f111a]">
            <nav className="border-b border-gray-800 bg-[#161926] sticky top-0 z-50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            {/* Logo */}
                            <div className="flex shrink-0 items-center">
                             
<Link href="/dashboard" className="flex items-center gap-3">
 
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className="block h-8 w-auto text-blue-500 hover:text-white transition-colors"
    >
        <path d="M4 4h10v6H4zM16 4h4v6h-4zM4 12h10v8H4zM16 12h4v8h-4z" />
    </svg>
    
    <span className="text-xl font-black text-white italic uppercase tracking-tighter">
         <span className="text-blue-500">CineFlow</span>
    </span>
</Link>
                               
                            </div>

                            {/* Naviqasiya Linkləri (Desktop) */}
                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex">
                                <NavLink
        href={route('dashboard')}
        active={route().current('dashboard')}
        className={`text-sm transition ${
            route().current('dashboard')
                ? 'text-blue-400 font-semibold'
                : 'text-white/70 hover:text-white'
        }`}
    >
         İdarə paneli
    </NavLink>

    <NavLink
        href={route('movies.index')}
        active={route().current('movies.index')}
        className={`text-sm transition ${
            route().current('movies.index')
                ? 'text-blue-400 font-semibold'
                : 'text-white/70 hover:text-white'
        }`}
    >
        Filmlər
    </NavLink>

    <NavLink
        href={route('customers.index')}
        active={route().current('customers.index')}
        className={`text-sm transition ${
            route().current('customers.index')
                ? 'text-blue-400 font-semibold'
                : 'text-white/70 hover:text-white'
        }`}
    >
        Müştərilər
    </NavLink>

    <NavLink
        href={route('services.index')}
        active={route().current('services.index')}
        className={`text-sm transition ${
            route().current('services.index')
                ? 'text-blue-400 font-semibold'
                : 'text-white/70 hover:text-white'
        }`}
    >
        Xidmətlər
    </NavLink>

    <NavLink
        href={route('todos.index')}
        active={route().current('todos.index')}
        className={`text-sm transition ${
            route().current('todos.index')
                ? 'text-blue-400 font-semibold'
                : 'text-white/70 hover:text-white'
        }`}
    >
        Planlayıcı
    </NavLink>
                            </div>
                        </div>

                        {/* Profil Dropdown (Desktop) */}
                        <div className="hidden sm:ms-6 sm:flex sm:items-center">
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md">
                                            <button
                                                type="button"
                                                className="inline-flex items-center rounded-md border border-transparent bg-[#1f2333] px-3 py-2 text-sm font-medium leading-4 text-gray-300 transition duration-150 ease-in-out hover:text-white focus:outline-none"
                                            >
                                                {user.name}
                                                <svg className="-me-0.5 ms-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content align="right" contentClasses="py-1 bg-[#1f2333] border border-gray-700">
                                        <Dropdown.Link href={route('profile.edit')} className="text-gray-300 hover:bg-gray-800">Profile</Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button" className="text-gray-300 hover:bg-gray-800">Log Out</Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Burger Menu Button (Mobile) */}
                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown((prev) => !prev)}
                                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-800 hover:text-gray-300 focus:outline-none transition duration-150 ease-in-out"
                            >
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    <path className={showingNavigationDropdown ? 'inline-flex' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Menu (Açılan hissə) */}
                <div className={(showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden bg-[#161926] border-t border-gray-800'}>
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')} className="text-gray-300">
                            Dashboard
                        </ResponsiveNavLink>
                        <ResponsiveNavLink href={route('movies.index')} active={route().current('movies.index')} className="text-gray-300">
                            Movies
                        </ResponsiveNavLink>
                        <ResponsiveNavLink href={route('customers.index')} active={route().current('customers.index')} className="text-gray-300">
                            Müştərilər
                        </ResponsiveNavLink>
                       
                        <ResponsiveNavLink
                            href={route('services.index')}
                            active={route().current('services.index')}
                        >
                            Xidmətlər
                        </ResponsiveNavLink>
                         <ResponsiveNavLink
                            href={route('todos.index')}
                            active={route().current('todos.index')}
                            className="text-gray-300 "
                        >
                            Planlayıcı
                        </ResponsiveNavLink>
                    </div>

                    {/* Mobile Profil Məlumatları */}
                    <div className="border-t border-gray-800 pb-1 pt-4">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-200">{user.name}</div>
                            <div className="text-sm font-medium text-gray-500">{user.email}</div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')} className="text-gray-400">Profile</ResponsiveNavLink>
                            <ResponsiveNavLink method="post" href={route('logout')} as="button" className="text-gray-400 text-left w-full">
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Səhifə Başlığı (Header) */}
            {header && (
                <header className="bg-[#161926] shadow border-b border-gray-800">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 text-gray-200 uppercase tracking-widest text-sm font-bold">
                        {header}
                    </div>
                </header>
            )}

            {/* Əsas Kontent Alanı */}
            <main className="text-gray-200">
                {children}
            </main>
        </div>
    );
}