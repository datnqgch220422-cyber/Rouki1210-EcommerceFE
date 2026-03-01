
function Navbar({ cartCount, onCartOpen }) {
    return (
        <nav className="sticky top-0 z-30 bg-[#f5f0eb]/90 backdrop-blur-md border-b border-[#e8e2db]">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#c8a96e] inline-block" />
                    <span className="heading text-xl text-[#2c2c2c]">Maison</span>
                </div>

                {/* Nav links */}
                <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-[#888]">
                    {["New Arrivals", "Women", "Men", "Sale"].map((label) => (
                        <a key={label} href="#" className="hover:text-[#2c2c2c] transition-colors">
                            {label}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="text-[#888] hover:text-[#2c2c2c] transition-colors">
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                    </button>

                    <button
                        onClick={onCartOpen}
                        className="relative flex items-center gap-2 bg-[#2c2c2c] text-white rounded-full px-4 py-2 text-xs tracking-widest uppercase hover:bg-[#111] transition-all"
                    >
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        Cart
                        {cartCount > 0 && (
                            <span className="cart-badge w-5 h-5 rounded-full bg-[#c8a96e] text-[#2c2c2c] text-[10px] font-medium flex items-center justify-center -ml-1">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;