import { useState } from "react";
import charityimg from "../assets/charity.png";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    // navlinkclass
    const navLinkClass = ({ isActive }) =>
        isActive
            ? "text-purple-800 font-bold"
            : "text-gray-700 hover:text-purple-700 transition";

    // mobile
    const mobileNavLinkClass = ({ isActive }) =>
        isActive
            ? "block rounded-md bg-purple-100 px-4 py-3 font-bold text-purple-800"
            : "block rounded-md px-4 py-3 font-semibold text-gray-700 hover:bg-purple-50 hover:text-purple-700";

    function closeMenu() {
        setMenuOpen(false);
    }


    return (
        <header className="sticky top-0 z-50 border-b border-purple-200 bg-white shadow-sm">

            <section className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1 sm:px-6">

                {/* Home link to logo + foundation name */}
                <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
                    <div className="w-11 shrink-0 sm:w-16 md:w-20">
                        <img
                            src={charityimg}
                            alt="Virginia Chambers Charity Organisation logo"
                            className="w-full object-contain"
                        />
                    </div>

                    <div className="max-w-45 md:max-w-none sm:max-w-65">
                        <h2 className="text-sm font-bold leading-tight text-purple-900 sm:text-base md:text-lg">
                            Virginia Chambers Charity Organisation
                        </h2>
                    </div>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-8 md:flex">
                    <ul className="flex items-center gap-6 font-medium">
                        <li className="hover:underline">
                            <NavLink to="/" end className={navLinkClass}>
                                Home
                            </NavLink>
                        </li>

                        <li className="hover:underline">
                            <NavLink to="/about" className={navLinkClass}>
                                About Us
                            </NavLink>
                        </li>

                        <li className="hover:underline">
                            <NavLink to="/projects" className={navLinkClass}>
                                Projects
                            </NavLink>
                        </li>

                        <li className="hover:underline">
                            <NavLink to="/campaign" className={navLinkClass}>
                                Campaigns
                            </NavLink>
                        </li>

                        <li className="hover:underline">
                            <NavLink to="/volunteer" className={navLinkClass}>
                                Volunteer
                            </NavLink>
                        </li>

                        <li className="hover:underline">
                            <NavLink to="/contact" className={navLinkClass}>
                                Contact Us
                            </NavLink>
                        </li>
                    </ul>

                    <Link
                        to="/donate"
                        className="rounded-md bg-purple-800 px-5 py-2 font-bold text-white transition hover:bg-purple-900"
                    >
                        Donate
                    </Link>
                </nav>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-md p-2 text-purple-900 transition hover:bg-purple-50 md:hidden"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
                </button>

            </section>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="border-t border-purple-100 bg-white shadow-md md:hidden">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                        <nav>
                            <ul className="space-y-2">
                                <li>
                                    <NavLink
                                        to="/"
                                        end
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}

                                    >
                                        Home
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/about"
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}
                                    >
                                        About Us
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/projects"
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}
                                    >
                                        Projects
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/campaign"
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}
                                    >
                                        Campaigns
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/volunteer"
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}
                                    >
                                        Volunteer
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink
                                        to="/contact"
                                        className={mobileNavLinkClass}
                                        onClick={closeMenu}
                                    >
                                        Contact Us
                                    </NavLink>
                                </li>
                            </ul>

                            <div className="mt-4">
                                <Link
                                    to="/donate"
                                    onClick={closeMenu}
                                    className="block rounded-md bg-purple-800 px-5 py-3 text-center font-bold text-white transition hover:bg-purple-900"
                                >
                                    Donate
                                </Link>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;