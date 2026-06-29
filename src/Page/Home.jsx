import { Link } from "react-router-dom";
import hero1Img from "../assets/hero1.png";
import home1img from "../assets/home1.png";
import home2img from "../assets/home2.jpg";
import home3img from "../assets/home3.png";
import home4img from "../assets/home4.png";
import partimg from "../assets/part.jpg";
import children1img from "../assets/children1.png";
import { useState, useEffect } from "react";
import CountUp from "../Components/CountUp";
import { Heroslides } from "../Heroslider/Heroslides";
import vid1 from "../assets/video/vid1.mp4";
import About from "../Page/About"
import Projects from "./Projects";
import Campaign from "./Campaign";
import Volunteer from "./Volunteer";
import Donate from "./Donate";

function Home() {

    const [current, setCurrent] = useState(0)

    // slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % Heroslides.length)
        }, 5500);
        return () => clearInterval(interval)
    }, [])

    // stats count
    const stats = [
        {
            number: 20,
            suffix: "+",
            title: "Projects",
            text: "Providing support, relief, and care to vulnerable individuals and families.",
        },
        {
            number: 2000,
            suffix: "+",
            title: "Communities Reached",
            text: "Passionate people giving their time and skills to support our mission.",
        },
        {
            number: 12,
            suffix: "+",
            title: "States Reached",
            text: "Community-driven initiatives focused on empowerment and social impact.",
        },
        {
            number: 9,
            suffix: "+",
            title: "Years of Operation",
            text: "Years of serving communities through compassion, outreach, and support.",
        },
    ];

    // array program
    const programs = [

        {
            category: "Emergency Relief",
            image: home1img,
            title: "Street Out Reach",
            text: "Responding quickly to disasters with food, shelter, and medical assistance.",
        },
        {
            category: "Relief Support",
            image: hero1Img,
            title: "Food Relief Program",
            text: "Providing food packs and essential support to vulnerable families and individuals facing hardship.",
        },
        {
            category: "Education",
            image: children1img,
            title: "Children Education",
            text: "To provide girls and boys with education and skills to expand for a brighter future.",
        },
        {
            category: "Empowerment",
            image: home3img,
            title: "Gender",
            text: "To encourage gender equality and social inclusion while reducing poverty rate.",
        },
        {
            category: "Healthcare",
            image: home4img,
            title: "Medical Outreach",
            text: "Connecting underserved communities with basic healthcare support, awareness, and outreach services.",
        },

        {
            title: "Community Development",
            image: partimg,
            text: "Supporting sustainable development through water, sanitation, and local projects.",
        },
    ];



    return (
        <>
            <section className="relative h-screen overflow-hidden">
                {Heroslides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${current === index ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/20" />

                        {/* Content */}
                        <div className="absolute inset-0 flex items-center ">
                            <div className="mt-10 max-w-6xl px-6 text-white m-auto">
                                <div
                                    className={`max-w-2xl transition-all duration-700 ${current === index
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-10 opacity-0"
                                        }`}

                                >
                                    <h1 className="text-5xl font-bold mt-2">
                                        {slide.title}
                                    </h1>

                                    <p className="mt-8 inline-block rounded-lg bg-white px-6 py-2 text-center text-black shadow-xl">
                                        <h2 className="mt-2 text-3xl font-bold tracking-wider text-green-700">
                                            {slide.text}
                                        </h2>
                                    </p>

                                    <div className="mt-4 inline-block rounded-lg bg-white px-6 py-4 text-center text-black shadow-xl">
                                        <h2 className="mt-2 text-3xl font-bold tracking-wider text-green-700">
                                            {slide.account}
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}


                {/* Dots */}
                <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
                    {Heroslides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`h-3 w-3 rounded-full ${current === index
                                ? "bg-white"
                                : "bg-white/50"
                                }`}
                        />
                    ))}
                </div>
            </section>




            {/* number Stats */}
            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-6">
                    {/* Section Heading */}
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Our Impact
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Changing Lives Through Compassion and Action
                        </h2>
                        <p className="mt-4 text-gray-600">
                            Every donation, volunteer effort, and outreach project contributes
                            to meaningful change in the lives of people and communities we serve.
                        </p>
                    </div>


                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <h3 className="text-4xl font-bold text-purple-800">
                                    <CountUp end={item.number} suffix={item.suffix} duration={2500} />
                                </h3>
                                <p className="mt-3 text-lg font-semibold text-purple-950">
                                    {item.title}
                                </p>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About PREVIEW SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

                    {/* Left Content */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            About Us
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            Building Hope, Restoring Dignity, and Transforming Communities
                        </h2>

                        <p className="mt-6 text-gray-700 leading-7">
                            Virginia Chambers Charity Organisation exists to support vulnerable
                            individuals, families, and communities through practical outreach,
                            empowerment initiatives, and compassionate humanitarian care.
                        </p>

                        <p className="mt-4 text-gray-700 leading-7">
                            We believe that every person deserves dignity, opportunity, and
                            access to the support they need to thrive. Through collaboration,
                            service, and generosity, we work to create lasting impact and a
                            better future for those in need.
                        </p>

                        {/* Mission + Vision Cards */}
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl bg-white p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-purple-900">Our Mission</h3>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    To uplift lives through outreach, care, empowerment, and
                                    sustainable support for vulnerable communities.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-purple-900">Our Vision</h3>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    A world where compassion, opportunity, and support reach every
                                    person who needs it most.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Image  */}
                    <div className="flex justify-center">
                        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
                            <img
                                src={home2img}
                                alt="Virginia Chambers Charity Organisation community support"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURED PROGRAMS SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">

                    {/* Section Heading */}
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Our Programs
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Programs and Campaigns That Create Real Impact
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Through targeted outreach and community-centered support, Virginia
                            Chambers Charity Organisation provides programs that bring hope,
                            care, and opportunity to people who need it most.
                        </p>
                    </div>

                    {/* Programs Grid */}
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {programs.map((program, index) => (
                            <div
                                key={index}
                                className="flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-purple-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="h-52 w-full object-cover sm:h-56 lg:h-64"
                                />
                                <div className="flex flex-1 flex-col p-5 sm:p-6">

                                    <h3 className="mt-3 text-xl font-bold text-purple-950 sm:text-2xl">
                                        {program.title}
                                    </h3>

                                    <p className="text-xs font-semibold uppercase tracking-widest text-purple-700 sm:text-sm">
                                        {program.category}
                                    </p>

                                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-700 sm:text-base">
                                        {program.text}
                                    </p>

                                    <Link to="/campaign" className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-purple-800 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-purple-900 sm:w-fit">
                                        Learn More
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-6">
                <video
                    className="w-full max-w-2xl aspect-video rounded-xl mx-auto shadow-lg"
                    controls
                    preload="none"
                    playsInline
                    poster={home4img}
                >
                    <source src={vid1} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </section>




            {/* FINAL CTA SECTION */}
            < section className="bg-purple-200 py-20" >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-8 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Join Our Mission
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Be Part of the Change and Help Us Build a Better Future
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                Whether you choose to donate, volunteer, partner with us, or
                                simply spread awareness, your support helps Virginia Chambers
                                Charity Organisation bring hope, care, and opportunity to people
                                and communities in need.
                            </p>

                            {/* CTA Buttons */}
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Contact Us
                                </Link>

                                <Link
                                    to="/donate"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Donate Now
                                </Link>

                                <Link
                                    to="/volunteer"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Become a Volunteer
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            <section id="project">
                <div className="flex justify-center py-4">
                    <Link
                        to="/projects"
                        className="inline-flex items-center justify-center rounded-full border-2 border-green0-70 bg-purple-100 px-6 py-2 text-sm font-semibold tracking- text-purple-900  hover:bg-purple-100 hover:purple-100 hover:shadow-lg sm:px-8"
                    >
                        Our Projects
                    </Link>
                </div>

                <Projects />
            </section>

            <section id="campaign">
                <div className="flex justify-center py-4">
                    <Link
                        to="/campaign"
                        className="inline-flex items-center justify-center rounded-full border-2 border-green0-70 bg-purple-100 px-6 py-2 text-sm font-semibold tracking- text-purple-900  hover:bg-purple-100 hover:purple-100 hover:shadow-lg sm:px-8"
                    >
                        Our Campaign
                    </Link>
                </div>

                <Campaign />
            </section>

            <section id="donate">
                <div className="flex justify-center py-4">
                    <Link
                        to="/about"
                        className="inline-flex items-center justify-center rounded-full border-2 border-green0-70 bg-purple-100 px-6 py-2 text-sm font-semibold tracking- text-purple-900  hover:bg-purple-100 hover:purple-100 hover:shadow-lg sm:px-8"
                    >
                        Donate
                    </Link>
                </div>

                <Donate />
            </section>

            <section id="volunteer">
                <div className="flex justify-center py-4">
                    <Link
                        to="/volunteer"
                        className="inline-flex items-center justify-center rounded-full border-2 border-green0-70 bg-purple-100 px-6 py-2 text-sm font-semibold tracking- text-purple-900  hover:bg-purple-100 hover:purple-100 hover:shadow-lg sm:px-8"
                    >
                        Volunteer
                    </Link>
                </div>

                <Volunteer />
            </section>

            <section id="about">
                <div className="flex justify-center py-4">
                    <Link
                        to="/about"
                        className="inline-flex items-center justify-center rounded-full border-2 border-green0-70 bg-purple-100 px-6 py-2 text-sm font-semibold tracking- text-purple-900  hover:bg-purple-100 hover:purple-100 hover:shadow-lg sm:px-8"
                    >
                        About Us
                    </Link>
                </div>

                <About />
            </section>



        </>


    );




}

export default Home;