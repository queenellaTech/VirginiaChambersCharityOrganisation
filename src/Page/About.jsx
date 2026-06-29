import helppImg from "../assets/helpp.png"
import virimg from "../assets/vir.png"
import wImg from "../assets/w.png"
import fennyImg from "../assets/fenny.png"
import sppImg from "../assets/spp.png"
import fabianImg from "../assets/fabian.png"
import aloyImg from "../assets/aloy.png"
import emekaImg from "../assets/emeka.png"
import charityimg from "../assets/charity.png"
import { Link } from "react-router-dom"



function About() {




    const teamMembers = [
        {
            name: "Virginia Dyer",
            role: "Executive Founder",
            image: virimg,
        },
        {
            name: "Mr. William",
            role: "Director",
            image: wImg,
        },
        {
            name: "Emma Fernyhough",
            role: "Director",
            image: fennyImg,
        },
        {
            name: "Anita",
            role: "Coordinator",
            image: sppImg,
        },
        {
            name: "Aloysius Amadi",
            role: "Director",
            image: aloyImg,
        },
        {
            name: "Febian Onunze",
            role: "Coordinator",
            image: fabianImg,
        },
        {
            name: "Rt. Hon. Sunday Olisemeka (DGN)",
            role: "Coordinator",
            image: emekaImg,
        },
    ];

    return (
        <>
            {/* ABOUT HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        About Virginia Chambers Charity Organisation
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        A Foundation Built on Compassion, Hope, and Community Impact
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Virginia Chambers Charity Organisation is committed to supporting
                        vulnerable individuals, families, and communities through outreach,
                        empowerment, humanitarian care, and sustainable support programs.
                    </p>
                </div>
            </section>

            {/* OUR STORY SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
                    {/* Left Image */}
                    <div className="flex justify-center">
                        <div className="overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src={helppImg}
                                alt="charity.png"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div>
                        <p className="inline-block text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Sustainable development goal
                        </p>

                        <h2 className=" mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            What we do
                        </h2>

                        <p className=" mt-6 leading-7 text-gray-700">
                            Virginia Chambers Charity Organization is an international humanitarian nonprofit with its World Headquarters in London, United Kingdom, and Africa Headquarters in Enugu State, Nigeria, serving countries across the African continent.  Founded on the values of compassion, service, and social justice, the organization was established to respond to the growing needs of the less privileged—providing food, shelter, medical aid, education, empowerment programs, and emergency relief to people facing hardship, crisis, or systemic poverty.
                        </p>

                        <p className=" mt-4 leading-7 text-gray-700">
                            With a strong presence in urban and rural communities, we work with local leaders, partners, and volunteers to implement sustainable projects that create lasting impact. Whether it’s responding to emergencies, helping displaced families, offering support to widows and orphans, or empowering youths and women, Virginia Chambers Charity Organization stands as a symbol of hope and action.
                        </p>
                    </div>
                </div>
            </section>

            {/* MISSION & VISION SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Mission
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Why We Exist and the Future We Hope to Build
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <h3 className="text-2xl font-bold text-purple-900">Our Mission</h3>
                            <p className="mt-4 leading-7 text-gray-700">
                                Uplift the lives of the less privileged by providing humanitarian support, relief in times of trouble, and sustainable empowerment across the world ,Europe And African nations. Guided by compassion, equity, and accountability, we are committed to creating impactful solutions that restore hope, dignity, and opportunity to individuals and communities in need.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white p-8 shadow-sm">
                            <h3 className="text-2xl font-bold text-purple-900">Our Goals</h3>
                            <p className="mt-4 leading-7 text-gray-700">
                                Our core values define who we are and guide everything we do. We serve with compassion and integrity, ensuring transparency, honesty, and deep care for humanity. We uphold equity by treating everyone with dignity and fairness. We are accountable stewards of our resources, focused on measurable impact. Through strong collaboration with communities and partners, we drive sustainable change. We build resilience by helping individuals overcome adversity, and we remain committed to selfless service—especially in times of crisis and need.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* WHO WE SERVE SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-4xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Who We Serve
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Supporting People and Communities Who Need It Most
                        </h2>

                        <p className="mt-6 leading-8 text-gray-700">
                            Our work is centered on vulnerable children, struggling families,
                            women in need of support, underserved communities, and individuals
                            facing social or economic hardship. We believe that everyone
                            deserves dignity, care, and access to opportunities that can help
                            them move forward.
                        </p>

                        <p className="mt-4 leading-8 text-gray-700">
                            Through relief support, education initiatives, healthcare outreach,
                            empowerment programs, and community-centered care, Virginia
                            Chambers Charity Organisation seeks to bring practical help and
                            lasting hope to the people we serve.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">

                    {/* Heading */}
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Meet Our Amazing Team
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            The faces behind our success
                        </h2>

                        <p className="mt-4 text-gray-600">
                            We couldn’t do it without them
                        </p>
                    </div>

                    {/* Team Grid */}
                    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {teamMembers.map((member) => (
                            <div
                                key={member.name}
                                className="overflow-hidden rounded-3xl bg-purple-50 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="h-80 w-full object-cover"
                                />

                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-purple-950">
                                        {member.name}
                                    </h3>
                                    <p className="mt-2 text-sm font-medium text-purple-700">
                                        {member.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

export default About;