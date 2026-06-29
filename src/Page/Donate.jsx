import { Link } from "react-router-dom";

function Donate() {
    const impactCards = [
        {
            title: "Support Food Relief",
            text: "Your donation can help provide food packs and relief materials to vulnerable families facing hardship and hunger.",
        },
        {
            title: "Help Children Learn",
            text: "Support school supplies, educational materials, and opportunities that help children stay in school and build brighter futures.",
        },
        {
            title: "Fund Medical Outreach",
            text: "Contributions can help extend healthcare support, community outreach, and compassionate care to underserved people.",
        },
        {
            title: "Empower Women and Youth",
            text: "Your support helps create empowerment opportunities, practical aid, and growth-focused programs for women and young people.",
        },
        {
            title: "Respond to Emergency Needs",
            text: "Donations help us respond quickly to urgent family needs, crisis situations, and community hardship with practical support.",
        },
        {
            title: "Strengthen Community Welfare",
            text: "Giving helps us expand our community support efforts and continue serving people with dignity, care, and compassion.",
        },
    ];

    const waysToGive = [
        "Make a one-time financial donation",
        "Become a recurring monthly supporter",
        "Sponsor a campaign, child, or outreach initiative",
        "Partner with us as an individual, business, or organization",
    ];


    const bankAccounts = [
        { currency: "Naira Account", number: "5601667866" },
        { currency: "Euro Account", number: "5240089827" },
        { currency: "USD Account", number: "5240089810" },
    ];

    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                        Donate
                    </p>

                    <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-950 md:text-6xl">
                        Your Support Helps Us Bring Hope, Relief, and Opportunity to More Lives
                    </h1>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
                        Every donation to Virginia Chambers Charity Organisation helps us
                        reach vulnerable individuals, support struggling families, empower
                        children and youth, and respond to urgent community needs with
                        compassion and action.
                    </p>
                </div>
            </section>

            {/* bank transfer details */}
            <div className="mt-8 grid gap-6 md:grid-cols-3">
                {bankAccounts.map((account) => (
                    <div key={account.currency} className="rounded-2xl bg-purple-50 p-6">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            {account.currency}
                        </p>
                        <h4 className="mt-3 text-2xl font-bold text-purple-950">
                            {account.number}
                        </h4>
                    </div>
                ))}
            </div>


            {/* WHY DONATE SECTION */}
            <section className="bg-white py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Why Donate
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-purple-950 md:text-4xl">
                            Your Giving Helps Us Serve People With Practical Care and Lasting Impact
                        </h2>

                        <p className="mt-6 leading-7 text-gray-700">
                            Donations make it possible for us to support children, families,
                            women, youth, and underserved communities through outreach,
                            education support, relief assistance, healthcare efforts, and
                            empowerment initiatives.
                        </p>

                        <p className="mt-4 leading-7 text-gray-700">
                            Whether large or small, every contribution helps us continue our
                            mission of compassion, dignity, hope, and meaningful support for
                            people in need.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-purple-50 p-8 shadow-sm">
                        <h3 className="text-2xl font-bold text-purple-950">
                            What Your Donation Can Help Make Possible
                        </h3>

                        <ul className="mt-6 space-y-4 text-gray-700">
                            <li>• Food packs and emergency relief support</li>
                            <li>• School materials and education assistance for children</li>
                            <li>• Healthcare outreach and compassionate community support</li>
                            <li>• Women and youth empowerment opportunities</li>
                            <li>• Help for families facing hardship and crisis situations</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* IMPACT CARDS SECTION */}
            <section className="bg-purple-50 py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Donation Impact
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Areas Your Support Can Strengthen
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Your generosity helps fund the practical work we do across our
                            outreach programs, community initiatives, and support campaigns.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {impactCards.map((card) => (
                            <div
                                key={card.title}
                                className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm"
                            >
                                <h3 className="text-2xl font-bold text-purple-950">
                                    {card.title}
                                </h3>
                                <p className="mt-4 leading-7 text-gray-700">{card.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* WAYS TO GIVE SECTION */}
            <section className=" py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">
                            Ways to Give
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-purple-950 md:text-4xl">
                            Different Ways You Can Support Our Mission
                        </h2>

                        <p className="mt-4 text-gray-600">
                            Whether you want to give once, give regularly, sponsor a cause, or
                            partner with us, your support matters.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2">
                        {waysToGive.map((item) => (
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
            <section className="-mt-9 py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="rounded-3xl border border-purple-800 bg-purple-900 px-3 py-14 shadow-xl md:px-12">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                                Make an Impact Today
                            </p>

                            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Help Us Continue Changing Lives Through Compassion and Action
                            </h2>

                            <p className="mt-5 text-base leading-7 text-purple-100 md:text-lg">
                                Your donation helps Virginia Chambers Charity Organisation extend
                                care, support, dignity, and opportunity to people who need it
                                most. Together, we can do more.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    to="/contact"
                                    className="rounded-md bg-white px-6 py-3 font-semibold text-purple-900 transition hover:bg-purple-100"
                                >
                                    Contact Us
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

export default Donate;