const About = () => {
return (
    <div className="max-w-6xl mx-auto py-12">

      {/* Heading Section */}
    <section className="text-center mb-16">

        <h1 className="text-5xl font-bold mb-6">
            About DevNova Technologies
        </h1>

        <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-8">
            DevNova Technologies is a modern software development company
            focused on building innovative, scalable, and responsive
            digital solutions using the latest frontend and backend
            technologies. Our team specializes in creating professional
            web applications with modern UI design and clean architecture.
        </p>

    </section>

      {/* About Content */}
    <section className="grid md:grid-cols-2 gap-10 items-center">

        <div>

        <h2 className="text-3xl font-bold mb-5">
            Our Mission
        </h2>

        <p className="text-gray-600 leading-8 mb-5">
            At Devnova Technologies, our mission is to deliver
            high-quality software solutions that help businesses
            grow with modern technology and scalable digital products.
        </p>

        <p className="text-gray-600 leading-8 mb-5">
            We focus on creating responsive applications using
            React.js, React Router DOM, Tailwind CSS, Node.js,
            and modern development practices to ensure performance,
            maintainability, and user-friendly experiences.
        </p>

        <p className="text-gray-600 leading-8">
            Our development team combines creativity, problem-solving,
            and technical expertise to build secure and optimized
            applications for startups, businesses, and enterprise clients.
        </p>

        </div>

        <div className="bg-black text-white rounded-3xl p-10">

        <h2 className="text-3xl font-bold mb-6">
            Why DevNova Technologies?
        </h2>

        <div className="space-y-5 text-gray-300 leading-7">

            <p>
            ✔ Modern React.js application development
            </p>

            <p>
            ✔ Responsive and mobile-friendly UI design
            </p>

            <p>
            ✔ Scalable frontend and backend architecture
            </p>

            <p>
            ✔ Secure API integration and routing systems
            </p>

            <p>
            ✔ Clean code structure and reusable components
            </p>

            <p>
            ✔ Professional development workflow and deployment
            </p>

        </div>

        </div>

    </section>

      {/* Team Section */}
    <section className="py-20">

        <div className="text-center mb-14">

        <h2 className="text-4xl font-bold mb-4">
            Our Development Teams
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto leading-8">
            DevNova Technologies includes skilled professionals
            working together to design, develop, and maintain
            modern digital products with advanced technologies.
        </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h3 className="text-2xl font-bold mb-4">
                Frontend Team
            </h3>

            <p className="text-gray-600 leading-7">
                Our frontend developers build responsive interfaces,
                reusable components, and interactive user experiences
                using React.js and Tailwind CSS.
            </p>

        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h3 className="text-2xl font-bold mb-4">
                Backend Team
            </h3>

            <p className="text-gray-600 leading-7">
                Backend engineers develop secure APIs, database systems,
                authentication modules, and scalable server-side logic
                for high-performance applications.
            </p>

        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">

            <h3 className="text-2xl font-bold mb-4">
                UI/UX Team
            </h3>

            <p className="text-gray-600 leading-7">
                UI/UX designers focus on user-friendly layouts,
                accessibility, animations, and modern interface
                experiences across all devices.
            </p>

        </div>

        </div>

    </section>

      {/* Contact Section */}
    <section className="bg-black text-white rounded-3xl p-12 text-center">

        <h2 className="text-4xl font-bold mb-5">
            Connect With DevNova Technologies
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto leading-8 mb-8">
            DevNova Technologies continues to deliver innovative
            software solutions with modern technologies and
            professional development standards focused on quality,
            scalability, and performance.
        </p>

        <div className="flex flex-wrap justify-center gap-5">

        <a
            href="mailto:www.abdul2006ghs@gmail.com"
            className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition duration-300">
            www.abdul2006ghs@gmail.com
        </a>

            <a
            href="https://www.linkedin.com/in/abdul-rahuman-mujeeb-v-a-0a54b3394"
            target="_blank"
            rel="noreferrer"
            className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300">
            LinkedIn
            </a>

        </div>

    </section>

    </div>
);
};

export default About;