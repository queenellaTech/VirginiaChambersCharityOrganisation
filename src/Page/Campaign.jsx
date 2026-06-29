import { Link } from "react-router-dom";
import campaign1img from "../assets/campaign1.jpeg";
import campaign2img from "../assets/campaign2.jpeg";
import campaign3img from "../assets/campaign3.jpeg";
import campaign4img from "../assets/campaign4.jpeg";
import home1img from "../assets/home1.png";
import children2img from "../assets/children2.png";
import partimg from "../assets/part.jpg";
import Sschimg from "../assets/Ssch.png";
import vid3 from "../assets/video/vid3.mp4";
import home2img from "../assets/home2.jpg"

function Campaign() {

    const campaigns = [
        {
            title: "Back-to-School Support Drive",
            image: children2img,
            category: "Education Campaign",
            text: "Helping children from vulnerable families return to school with books, uniforms, school bags, and essential learning materials.",
            goal: "Goal: Support 200 children before the next school term",
        },
        {
            title: "Community Food Relief Campaign",
            image: campaign2img,
            category: "Relief Campaign",
            text: "Providing food packs, relief supplies, and practical assistance to families facing hunger, financial hardship, and difficult living conditions.",
            goal: "Goal: Reach 100 struggling families this month",
        },
        {
            title: "Rural Healthcare Outreach Appeal",
            image: campaign3img,
            category: "Healthcare Campaign",
            text: "Supporting outreach visits that bring health awareness, basic medical care, and compassionate assistance to underserved communities.",
            goal: "Goal: Fund 3 outreach visits this quarter",
        },
        {
            title: "Women Empowerment Support Fund",
            image: campaign4img,
            category: "Empowerment Campaign",
            text: "Raising support for women-focused empowerment initiatives, practical aid, and opportunities that help women build stronger futures.",
            goal: "Goal: Support 50 women with empowerment resources",
        },
        {
            title: "Emergency Family Support Fund",
            image: partimg,
            category: "Emergency Campaign",
            text: "Responding to urgent family needs with care packages, emergency relief, and support for households going through crisis situations.",
            goal: "Goal: Provide emergency support to 40 families",
        },
        {
            title: "Youth Hope & Mentorship Initiative",
            image: home1img,
            category: "Youth Campaign",
            text: "Creating opportunities for young people through mentorship, support programs, guidance, and encouragement for personal growth.",
            goal: "Goal: Sponsor 60 young people in mentorship programs",
        },
    ];

    const supportWays = [
        "Make a financial donation to support an active campaign",
        "Volunteer your time during outreach and campaign events",
        "Partner with us as an individual, business, or community supporter",
        "Help spread awareness by sharing our campaigns with others",
    ];

    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        Our Campaigns
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        Active Campaigns Bringing Hope, Relief, and Support to People in Need
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Our campaigns focus on urgent needs, compassionate outreach, and
                        practical support for vulnerable individuals, families, and
                        communities. Every contribution helps us respond with care and
                        meaningful action.
                    </p>
                </div>
            </section>

            {/* ACTIVE CAMPAIGNS SECTION */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Active Campaigns
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Causes You Can Support Right Now
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Each campaign is designed to respond to real needs in our
                            communities through education support, relief care, healthcare
                            outreach, and empowerment-focused assistance.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {campaigns.map((campaign) => (
                            <div
                                key={campaign.title}
                                className="flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-purple-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <img
                                    src={campaign.image}
                                    alt={campaign.title}
                                    className="h-52 w-full object-cover sm:h-56 lg:h-64"
                                />
                                <div className="flex flex-1 flex-col p-5 sm:p-6">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-purple-700 sm:text-sm">
                                        {campaign.category}
                                    </p>

                                    <h3 className="mt-3 text-xl font-bold text-purple-950 sm:text-2xl">
                                        {campaign.title}
                                    </h3>

                                    <p className="mt-4 flex-1 text-sm leading-7 text-gray-700 sm:text-base">
                                        {campaign.text}
                                    </p>

                                    <p className="mt-5 text-sm font-semibold text-purple-800">
                                        {campaign.goal}
                                    </p>

                                    <Link
                                        to="/donate"
                                        className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-purple-800 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-purple-900 sm:w-fit"
                                    >
                                        Support This Campaign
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
                    poster={home2img}

                >
                    <source src={vid3} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </section>

            {/* WHY CAMPAIGNS MATTER SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
                    {/* Left Image */}
                    <div className="flex justify-center">
                        <div className="overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src={Sschimg}
                                alt="Charity.png"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Why These Campaigns Matter
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            Timely Support Can Change Lives in Powerful Ways
                        </h2>

                        <p className="mt-6 leading-7 text-gray-700">
                            Many families and individuals face urgent challenges that cannot
                            wait. From food insecurity and lack of school supplies to medical
                            needs and community hardship, these campaigns allow us to respond
                            quickly and compassionately where help is needed most.
                        </p>

                        <p className="mt-4 leading-7 text-gray-700">
                            At Virginia Chambers Charity Organisation, we believe every act of
                            support matters. Whether big or small, your contribution helps us
                            extend relief, dignity, encouragement, and opportunity to people
                            going through difficult seasons.
                        </p>
                    </div>
                </div>
            </section>

            {/* HOW YOU CAN HELP SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            How You Can Help
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Join Us in Supporting Active Causes
                        </h2>

                        <p className="mt-4 text-gray-600">
                            There are several ways to stand with us and help move our campaigns
                            forward.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2">
                        {supportWays.map((item) => (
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

            {/* FINAL CTA SECTION */}
            <section className="bg- py-3">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-8 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Take Action Today
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Help Us Keep These Campaigns Moving Forward
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                By donating, volunteering, or partnering with Virginia Chambers
                                Charity Organisation, you help us respond to urgent needs with
                                compassion, care, and practical support.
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

export default Campaign;