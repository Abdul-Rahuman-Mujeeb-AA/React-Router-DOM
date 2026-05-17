import { Link } from "react-router-dom";

const Home = () => {
return (
    <div className="max-w-7xl mx-auto">

      {/* Hero Section */}
    <section className="text-center py-24">

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-1">
            Welcome to DevNova Technologies
        </h1>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-8">
            DevNova Technologies is a modern software development company
            focused on building scalable, responsive, and high-performance
            web applications using React.js, React Router DOM, Tailwind CSS,
            and modern frontend technologies. This project demonstrates
            routing systems, dynamic pages, responsive layouts, reusable
            components, and clean UI architecture.
        </p>

        <div className="flex justify-center gap-5 mt-10 flex-wrap">

            <Link
            to="/users"
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition duration-300"
            >
            Explore Developers
            </Link>

            <Link
            to="/about"
            className="border border-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition duration-300"
            >
            Learn More
            </Link>

        </div>

        </section>

      {/* Developers Features Section */}
        <section className="py-10">

        <div className="text-center mb-14">

            <h2 className="text-4xl font-bold mb-4">
            Our Development Teams
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto leading-8">
            Devnova Technologies includes experienced frontend,
            backend, and full stack developers focused on creating
            innovative and scalable digital solutions for modern businesses.
            </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h2 className="text-2xl font-bold mb-4">
                Frontend Developers
            </h2>

            <p className="text-gray-600 leading-7">
                Our frontend developers build responsive user interfaces
                using React.js, Tailwind CSS, and modern UI frameworks
                to deliver smooth user experiences.
            </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h2 className="text-2xl font-bold mb-4">
                Backend Developers
            </h2>

            <p className="text-gray-600 leading-7 ">
                Backend developers at Devnova Technologies develop
                secure APIs, authentication systems, and scalable
                server-side applications using Node.js and Express.js.
            </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h2 className="text-2xl font-bold mb-4">
                Full Stack Developers
            </h2>

            <p className="text-gray-600 leading-7">
                Our full stack developers manage complete application
                development from frontend UI design to backend database
                integration and deployment.
            </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h2 className="text-2xl font-bold mb-4">
                UI/UX Designers
            </h2>

            <p className="text-gray-600 leading-7">
                Creative designers focus on user-friendly layouts,
                accessibility, animations, and modern interface
                experiences for web and mobile platforms.
            </p>

        </div>

        </div>

    </section>

      {/* Services Section */}
    <section className="py-20">

        <div className="text-center mb-14">

        <h2 className="text-4xl font-bold mb-4">
            Services Offered
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto leading-8">
            Devnova Technologies provides modern software development
            services tailored for startups, businesses, and enterprise
            applications with scalable technology solutions.
        </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-black text-white p-8 rounded-2xl">

            <h3 className="text-2xl font-bold mb-4">
                Web Development
            </h3>

            <p className="leading-7 text-gray-300">
                Building responsive and scalable websites using modern
                frontend and backend technologies.
            </p>

        </div>

        <div className="bg-black text-white p-8 rounded-2xl">

            <h3 className="text-2xl font-bold mb-4">
                API Integration
            </h3>

            <p className="leading-7 text-gray-300">
                Developing secure REST APIs and integrating third-party
                services for modern applications.
            </p>

        </div>

        <div className="bg-black text-white p-8 rounded-2xl">

            <h3 className="text-2xl font-bold mb-4">
                Responsive UI Design
            </h3>

            <p className="leading-7 text-gray-300">
                Designing responsive user interfaces optimized for
                mobile, tablet, and desktop experiences.
            </p>

        </div>

        </div>

    </section>

      {/* Company Section */}
    <section className="bg-black text-white rounded-3xl p-12 my-16 text-center">

        <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Devnova Technologies?</h2>

        <p className="max-w-4xl mx-auto text-gray-300 leading-8 text-lg">
            Devnova Technologies delivers modern, scalable, and
            performance-focused applications using the latest web
            technologies. Our developers focus on clean code,
            responsive design, optimized routing systems, reusable
            components, and professional UI architecture to create
            high-quality digital products.
        </p>

        <div className="mt-10">

            <Link
            to="/about"
            className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-200 transition duration-300">
            Discover More
            </Link>

        </div>

        </section>

    </div>
    );
};

export default Home;