import { Link } from "react-router-dom";
import { useState } from "react";

function Volunteer() {


    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        interest: "",
        availability: "",
        message: "",
    });
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(true);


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


    // handle submit
    function handleSubmit(event) {
        event.preventDefault();

        if (validateForm()) {
            console.log("Volunteer Form Submitted:", formData);

            alert("Thank you for volunteering!");

            setFormData({
                fullName: "",
                email: "",
                phone: "",
                location: "",
                interest: "",
                availability: "",
                message: "",
            });

            setErrors({});
        }

    }

    // formvalidation
    const validateForm = () => {
        let newErrors = {}
        if (!formData.fullName.trim()) {
            newErrors.fullName = "full Name is required"
        }

        if (!formData.email.trim()) {
            newErrors.email = "email is required"
        } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "phone number is required"
        }

        if (!formData.location.trim()) {
            newErrors.location = "location is required"
        }

        if (!formData.interest) {
            newErrors.interest = "Please select an area of interest";
        }

        if (!formData.availability) {
            newErrors.availability = "Please select your availability";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please tell us why you want to volunteer";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };



    // array reasons
    const reasons = [
        "Support outreach programs and community events",
        "Help vulnerable families, children, and communities in need",
        "Use your time and skills to create meaningful impact",
        "Become part of a mission built on compassion and service",
    ];

    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        Become a Volunteer
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        Join Us in Serving Communities With Compassion and Action
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Volunteers are an important part of Virginia Chambers Charity
                        Organisation. By giving your time, energy, and support, you can help
                        us reach more people, strengthen our outreach, and bring hope to
                        vulnerable communities.
                    </p>
                </div>
            </section>

            {/* WHY VOLUNTEER SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Why Volunteer With Us
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Be Part of Something That Truly Makes a Difference
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Volunteering with our foundation is a chance to serve, support,
                            and stand with people who need care, encouragement, and practical
                            help.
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

            {/* VOLUNTEER FORM SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
                    {/* LEFT TEXT */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Volunteer Form
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            Tell Us About Yourself
                        </h2>

                        <p className="mt-6 leading-7 text-gray-700">
                            Fill out the form below if you would like to volunteer with
                            Virginia Chambers Charity Organisation. We’d love to learn more
                            about you, your interests, and how you would like to support our
                            work.
                        </p>

                        <p className="mt-4 leading-7 text-gray-700">
                            Whether you want to help during outreach, assist with events,
                            support campaigns, or contribute your skills, your willingness to
                            serve matters.
                        </p>
                    </div>

                    {/* RIGHT FORM */}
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
                                    className={`w-full rounded-md border px-4 py-3 outline-none transition-all focus:ring-2
                                        ${errors.fullName
                                            ? "border-red-500 focus:ring-red-200"
                                            : "border-purple-200 focus:border-purple-500 focus:ring-purple-200"
                                        }`}
                                />
                                {errors.fullName && <p className=" mt-2 text-sm text-red-600">{errors.fullName}</p>}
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
                                    className={`w-full rounded-md border px-4 py-3 outline-none transition-all focus:ring-2
                                        ${errors.email
                                            ? "border-red-500 focus:ring-red-200"
                                            : "border-purple-200 focus:border-purple-500 focus:ring-purple-200"
                                        }`}
                                />
                                {errors?.email && <p className="mt-2 text-sm text-red-600 ">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    className={`w-full rounded-md border px-4 py-3 outline-none transition-all focus:ring-2
                                        ${errors.phone
                                            ? "border-red-500 focus:ring-red-200"
                                            : "border-purple-200 focus:border-purple-500 focus:ring-purple-200"
                                        }`}
                                />
                                {errors?.phone && <p className="mt-2 text-sm text-red-600 ">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    City / Location
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter your city or location"
                                    className="w-full rounded-md border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                />
                                {errors?.location && <p className="mt-2 text-sm text-red-600">{errors.location}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Area of Interest
                                </label>
                                <select
                                    name="interest"
                                    value={formData.interest}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                >
                                    <option value="">Select an area</option>
                                    <option value="outreach">Community Outreach</option>
                                    <option value="events">Event Support</option>
                                    <option value="fundraising">Fundraising Campaigns</option>
                                    <option value="children">Children Support Programs</option>
                                    <option value="health">Healthcare Outreach</option>
                                    <option value="general">General Volunteering</option>
                                </select>
                                {errors?.interest && <p className="mt-2 text-sm text-red-600">{errors.interest}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Availability
                                </label>
                                <select
                                    name="availability"
                                    value={formData.availability}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                >
                                    <option value="">Select availability</option>
                                    <option value="weekdays">Weekdays</option>
                                    <option value="weekends">Weekends</option>
                                    <option value="both">Both Weekdays and Weekends</option>
                                    <option value="occasionally">Occasionally / When Needed</option>
                                </select>
                                {errors?.availability && <p className="mt-2 text-sm text-red-600">{errors.availability}</p>}
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-950">
                                    Why would you like to volunteer?
                                </label>
                                <textarea
                                    rows="5"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us why you want to volunteer and how you would like to help..."
                                    className="w-full rounded-md border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                ></textarea>
                                {errors?.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-md bg-purple-800 px-6 py-3 font-semibold text-white transition hover:bg-purple-900"
                            >
                                Submit Volunteer Form
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* FINAL CTA SECTION */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-8 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Join Our Mission
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Give Your Time, Skills, and Heart to a Cause That Matters
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                Volunteers help us extend our reach, strengthen our programs,
                                and serve communities with greater care and impact. We’d be glad
                                to have you stand with us.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/donate"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Donate Instead
                                </Link>

                                <Link
                                    to="/contact"
                                    className="rounded-md border border-purple-300 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Volunteer;