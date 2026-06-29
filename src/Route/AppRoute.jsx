import { Routes, Route } from "react-router-dom";
import Home from "../Page/Home";
import About from "../Page/About";
import Contact from "../Page/Contact";
import Campaign from "../Page/Campaign";
import Layout from "../Mainlayout/Layout";
import Projects from "../Page/Projects";
import Donate from "../Page/Donate";
import Volunteer from "../Page/Volunteer";
import NotFound from "../Page/NotFound";



function AppRoute() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/campaign" element={<Campaign />} />
                <Route path="/donate" element={<Donate />} />
                <Route path="/volunteer" element={<Volunteer />} />
            </Route>

            {/* 404 page */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoute;