import { Link } from "react-router-dom";
import HeroImg from "../assets/hero1.png";
import vid5 from "../assets/video/vid5.mp4";
import sewingimg from "../assets/sewing.png"
import crippleimg from "../assets/cripple.png";
import forestimg from "../assets/forest.png";
import bottleimg from "../assets/bottle.png";
import children1img from "../assets/children1.png";
import helppimg from "../assets/helpp.png";



function Projects() {
    const programs = [
        {
            title: "The Jacob's well Project",
            image: sewingimg,
            text: "This project improves the quality of life for women in Enugu State by providing soft loans to promote financial independence, reduce poverty, and empower them economically",
        },
        {
            title: "Children Education Support",
            image: children1img,
            text: "Helping children access school supplies, uniforms, learning materials, and educational support for a brighter future.",
        },
        {
            title: "The afforestation Project",
            image: forestimg,
            text: "The Anambra Afforestation Project, funded by NCF, promotes forest development for erosion control, carbon storage, research, ecotourism, and local job creation.",
        },
        {
            title: "Women Empowerment Program",
            image: helppimg,
            text: "Supporting women through encouragement, skills development, and practical opportunities for growth and independence.",
        },
        {
            title: "The Income Generation Project",
            image: crippleimg,
            text: "With the generous support of Oxfam Novib, SSDO is thrilled to embark on a project aimed at providing training to 100 physically disabled women and men, in the repair and maintenance of Mobile phones.",
        },
        {
            title: "The P to b Project",
            image: bottleimg,
            text: "This project aims at providing temporal and permanent jobs for youths and women at the recycling company where plastics are used to manufacture bricks.",
        },
    ];

    const focusAreas = [
        "Food Relief and Emergency Support",
        "Education and School Assistance",
        "Healthcare Outreach and Awareness",
        "Women and Youth Empowerment",
        "Community Welfare and Family Support",
        "Long-Term Social Impact Initiatives",
    ];

    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        Our Projects & Programs
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        Programs That Bring Hope, Support, and Lasting Community Impact
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Virginia Chambers Charity Organisation is committed to practical
                        outreach, compassionate support, and empowerment-focused initiatives
                        that improve lives and strengthen communities.
                    </p>
                </div>
            </section>

            {/* PROGRAMS OVERVIEW SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            What We Do
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Programs Designed to Meet Real Needs
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Our work is rooted in compassion and action. We design programs
                            that respond to urgent needs while also creating opportunities for
                            long-term stability, dignity, and growth.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {programs.map((program) => (
                            <div
                                key={program.title}
                                className="flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-purple-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="h-52 w-full object-cover p- rounded-xl"
                                />
                                {/* <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                                    {program.category}
                                </p> */}

                                <h3 className="mt-3 text-xl font-bold text-purple-700 sm:text-2xl">
                                    {program.title}
                                </h3>

                                <p className="mt-4 flex-1 text-sm leading-7 text-gray-700 sm:text-base">
                                    {program.text}
                                </p>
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
                // poster={ }
                >
                    <source src={vid5} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </section>


            {/* OUR APPROACH SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
                    {/* Left Content */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Our Approach
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            We Combine Compassion, Practical Support, and Community Action
                        </h2>

                        <p className="mt-6 leading-7 text-gray-700">
                            Our programs are built around real human needs. We listen to
                            communities, identify urgent challenges, and respond with support
                            that is practical, respectful, and impact-driven.
                        </p>

                        <p className="mt-4 leading-7 text-gray-700">
                            Whether through relief materials, education support, healthcare
                            outreach, or empowerment initiatives, we aim to create both
                            immediate help and long-term positive change.
                        </p>
                    </div>

                    {/* Right Image */}
                    <div className="flex justify-center">
                        <div className="overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src={HeroImg}
                                alt="Hero.png"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* FOCUS AREAS SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Focus Areas
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Key Areas of Impact Across Our Work
                        </h2>

                        <p className="mt-4 text-gray-600">
                            We focus on practical areas of support that directly improve
                            quality of life and create stronger communities.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {focusAreas.map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-purple-100 bg-purple-50 p-6 shadow-sm"
                            >
                                <h3 className="text-lg font-bold text-purple-950">{item}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROGRAMS SECTION */}
            <section className=" py-8">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-8 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Support Our Work
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Help Us Expand Our Programs and Reach More People in Need
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                Your support helps Virginia Chambers Charity Organisation
                                continue providing relief, education support, healthcare
                                outreach, and empowerment opportunities to vulnerable
                                individuals and communities.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/donate"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Donate Now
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

export default Projects;