import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full bg-gradient-to-b from-[#1B004D] to-[#2E0A6F] text-white">
            <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center">
                <div className="flex items-center gap-0 mb-6">
                    <p className="text-white text-xl font-semibold tracking-tight m-0 p-0">💶 Next Bank</p>
                </div>
                <p className="text-center max-w-xl text-sm font-normal leading-relaxed">
                    Projet d'étude Next Bank réalisé par Yoann Saget en Next.JS : recherche et gestion de comptes bancaires.
                </p>
            </div>
            <div className="border-t border-[#3B1A7A]">
                <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm font-normal">
                    <Link href="https://github.com/YoannS01/NextBank">Next Bank</Link> ©2026. Projet d'étude ECV.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
