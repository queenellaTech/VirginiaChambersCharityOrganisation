import { useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
function Contact() {

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        subject: "",
        message: "",
    });
    const [errors, setErrors] = useState({})



    // validateform
    const validateForm = () => {
        let newErrors = {}
        if (!formData.fullName.trim()) {
            newErrors.fullName = "fullName is required"
        }
        if (!formData.email.trim()) {
            newErrors.email = "email is required"
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Invalid email address";
        }
        if (!formData.subject.trim()) {
            newErrors.subject = "subject is required"
        }
        if (!formData.message.trim()) {
            newErrors.message = "message is required"
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    // handle submit
    function handleSubmit(event) {
        event.preventDefault();

        if (validateForm()) {
            console.log("Contact Form Submitted:", formData);

            // Reset the form
            setFormData({
                fullName: "",
                email: "",
                subject: "",
                message: "",
            });


            setErrors({});
        }
    }

    // handle change
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
        }));
    }


    // contact informations
    const contactInfo = [
        {
            title: "Email Us",
            text: "Reach out for partnership, support, volunteering, or general enquiries.",
            value: " chambersvirginia7@gmail.com",
        },
        {
            title: "Call Us",
            text: "Speak with our team for urgent enquiries or support information.",
            value: "+234 8169617771",
        },
        {
            title: "Community Reach",
            text: "Serving vulnerable families, children, and communities through outreach and support initiatives.",
            value: "Plot 172 New Generation Layout Ugbene Transekulu Enugu State,Nigeria."
        },
        {
            title: "Support Hours",
            text: "Our team is available during working hours for enquiries and support communication.",
            value: "Mon - Fri | 9:00 AM - 5:00 PM",
        },
    ];

    const reasons = [
        "Partnership and sponsorship opportunities",
        "Volunteer enquiries and community support involvement",
        "Questions about campaigns, donations, or outreach programs",
        "General support, collaboration, or media enquiries",
    ];

    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        Contact Us
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        We’d Love to Hear from You and Work Together for Good
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Whether you want to donate, volunteer, partner with us, ask a
                        question, or learn more about Virginia Chambers Charity
                        Organisation, our team is here to connect with you.
                    </p>
                </div>
            </section>

            {/* CONTACT INFO SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Get in Touch
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Contact Information
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Reach us through the channels below for support, collaboration,
                            volunteering, or general enquiries.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                        {contactInfo.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-sm"
                            >
                                <h3 className="text-xl font-bold text-purple-950">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {item.text}
                                </p>
                                <p className="mt-4 font-semibold text-purple-800">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT FORM SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
                    {/* Left Content */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Send a Message
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            Let’s Start a Conversation
                        </h2>

                        <p className="mt-6 leading-7 text-gray-700">
                            We welcome questions, partnership requests, volunteering interest,
                            support enquiries, and any message from people who want to stand
                            with our mission.
                        </p>

                        <p className="mt-4 leading-7 text-gray-700">
                            Fill out the form and a member of our team will get back to you as
                            soon as possible.
                        </p>

                        <div className="flex flex-row gap-3 mt-3">
                            <Link
                                to="https://https://x.com"
                                target='blank'
                                rel="noopener noreferrer">
                                <FaXTwitter
                                    className="w-9 h-8"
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

                    {/* Right Form */}
                    <div className="rounded-3xl bg-white p-8 shadow-md">
                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className={`w-full  border rounded-md px-4 py-3 outline-none transition-colors 
                                    ${errors.fullName
                                            ? "border-red-500 focus:border-red-500"
                                            : "border-purple-200 focus:border-purple-500"
                                        }`}
                                />
                                {errors.fullName && <p className=" w-28 ml-3 text-red-800 text-xs">{errors.fullName}</p>}

                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    className={`w-full  border rounded-md px-4 py-3 outline-none transition-colors 
                                    ${errors.email
                                            ? "border-red-500 focus:border-red-500"
                                            : "border-purple-200 focus:border-purple-500"
                                        }`}
                                />
                                {errors.email && <p className=" mt-2 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this about?"
                                    className={`w-full  border rounded-md px-4 py-3 outline-none transition-colors 
                                    ${errors.subject
                                            ? "border-red-500 focus:border-red-500"
                                            : "border-purple-200 focus:border-purple-500"
                                        }`}
                                />
                                {errors.subject && <p className=" w-28 ml-3 text-red-800 text-xs">{errors.subject}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Message
                                </label>
                                <textarea
                                    rows="5"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    className="w-full rounded-md border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                ></textarea>
                                {errors.message && <p className=" w-24 ml-3 text-red-800 text-xs">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-md bg-purple-800 px-6 py-3 font-semibold text-white transition hover:bg-purple-900"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* WHY REACH OUT SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Why Reach Out
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            We Welcome Every Opportunity to Connect and Serve
                        </h2>

                        <p className="mt-4 text-gray-600">
                            There are many ways people and organizations can work with us,
                            support our mission, or seek information about our work.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2">
                        {reasons.map((reason) => (
                            <div
                                key={reason}
                                className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-sm"
                            >
                                <h3 className="text-lg font-bold text-purple-950">{reason}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA SECTION */}
            <section className="py-8">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-8 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Let’s Work Together
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Partner With Us, Support a Cause, or Join Our Mission
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                Virginia Chambers Charity Organisation believes lasting impact is
                                built through collaboration, compassion, and collective action.
                                We would love to hear from you.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/donate"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Donate Now
                                </Link>

                                <Link
                                    to="/campaign"
                                    className="rounded-md border border-purple-300 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
                                >
                                    View Campaigns
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;