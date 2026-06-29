import { Link } from "react-router-dom"
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";






function Footer() {
    return (
        <footer className="bg-purple-950 text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

                {/* Column 1 - Foundation Info */}
                <div>
                    <h2 className="text-2xl font-bold">
                        Virginia Chambers Charity Organisation
                    </h2>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-purple-100">
                        We are committed to supporting vulnerable individuals and communities
                        through compassion, outreach, empowerment, and sustainable impact.
                    </p>
                </div>

                {/* Column 2 - Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold">Quick Links</h3>
                    <ul className="mt-4 space-y-3 text-sm text-purple-100">
                        <li>
                            <Link to="/" className="hover:text-white hover:underline">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-white hover:underline">
                                About Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/projects" className="hover:text-white hover:underline">
                                Projects
                            </Link>
                        </li>

                        <li>
                            <Link to="/contact" className="hover:text-white hover:underline">
                                Contact Us
                            </Link>
                        </li>

                        <li>
                            <Link to="/campaign" className="hover:text-white hover:underline">
                                Campaign
                            </Link>
                        </li>
                        <li>
                            <Link to="/donate" className="hover:text-white hover:underline">
                                Donate
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3 - Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold">Contact Us</h3>
                    <div className="mt-4 text-sm text-purple-100">
                        <p>Email: chambersvirginia7@gmail.com</p>
                        <p>Phone: +234 8169617771</p>
                        <p>Address: Plot 172 New Generation Layout Ugbene Transekulu Enugu Nigeria</p>
                    </div>
                    <div className="flex flex-row gap-3 mt-2">
                        <Link
                            to="https://https://x.com"
                            target='blank'
                            rel="noopener noreferrer">
                            <FaXTwitter
                                className="w-9 h-8 bg-black"
                            />
                        </Link>

                        <Link
                            to="https://facebook.com"
                            target='blank'
                            rel="noopener noreferrer"
                        >
                            <FaFacebookSquare
                                className="w-9 h-9 text-blue-800"
                            />
                        </Link>

                        <Link
                            to="https://www.youtube.com/@OfficialVirginiaChambersFounda"
                            target='blank'
                            rel="noopener noreferrer"
                        >
                            <FaYoutube className="w-9 h-9 text-red-800 rounded" />
                        </Link>

                        <Link
                            to="https://instagram.com"
                            target='blank'
                            rel="noopener noreferrer"
                        >
                            <FaTiktok className="w-9 h-9 text-black" />
                        </Link>

                        <Link
                            to="https://www.linkedin.com"
                            target='blank'
                            rel="noopener noreferrer"
                        >
                            <IoLogoLinkedin className="w-9 h-9 text-blue-700" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom strip */}
            <div className="border-t border-purple-800 px-6 py-4 text-center text-sm text-purple-200">
                © {new Date().getFullYear()} LUTHC | Powered by LUTHC. All rights reserved.
            </div>
        </footer >
    );
}

export default Footer;