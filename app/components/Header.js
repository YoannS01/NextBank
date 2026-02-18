import Link from "next/link";

const Header = () => {
    return (
        <header className="bg-blue-950 border-b border-blue-950">
            <div className="max-w-6xl mx-auto px-6">
                <nav className="flex items-center justify-between h-16">

                    {/* Logo */}

                    <Link
                        href="/"
                        className="text-white text-xl font-semibold tracking-tight"
                    >
                        💶 Next Bank
                    </Link>

                    {/* Navigation */}
                    <ul className="flex items-center gap-8 text-sm">
                        <li>
                            <Link
                                href="/"
                                className="text-slate-300 hover:text-white transition"
                            >
                                Accueil
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/about"
                                className="text-slate-300 hover:text-white transition"
                            >
                                À propos
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
