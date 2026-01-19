"use client";

export function Header() {
    const handlePersonaManage = () => {
        const personaSection = document.querySelector('[data-persona-section]');
        if (personaSection) {
            personaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-surface-dark/90 backdrop-blur-md border-b border-border-light dark:border-border-dark px-4 sm:px-8 py-3 transition-colors duration-300">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3 text-primary dark:text-white group cursor-pointer">
                    <div className="size-8 bg-primary text-white rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-xl">auto_fix_high</span>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">메시지 어시스턴트</h2>
                </div>
                <div className="flex items-center gap-6 sm:gap-8">
                    <nav className="hidden sm:flex items-center gap-6">
                        <a
                            className="text-text-main dark:text-gray-300 text-sm font-medium hover:text-primary dark:hover:text-white transition-colors"
                            href="#"
                        >
                            기록
                        </a>
                        <a
                            className="text-text-main dark:text-gray-300 text-sm font-medium hover:text-primary dark:hover:text-white transition-colors"
                            href="#"
                        >
                            설정
                        </a>
                    </nav>
                    <button
                        onClick={handlePersonaManage}
                        className="hidden sm:flex items-center justify-center gap-2 rounded-lg h-9 px-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-text-main dark:text-white text-sm font-semibold transition-all"
                    >
                        <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                        <span className="truncate">페르소나 관리</span>
                    </button>
                    <button className="sm:hidden text-text-main dark:text-white">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
