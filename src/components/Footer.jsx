import { FaLinkedin, FaGithub, FaFacebook, FaTwitter } from "react-icons/fa";

const Footer = () => {
return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-gray-200 mt-10">
    <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand Section */}
            <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white">
                Devnova Technologies
            </h2>

            <p className="text-gray-400 mt-2">
                Built using React Router DOM & Tailwind CSS
            </p>
            </div>

          {/* Social Icons */}
            <div className="flex gap-6 text-2xl">
            <a
                href="https://www.linkedin.com/in/abdul-rahuman-mujeeb-v-a-0a54b3394"
                target="_blank"
                rel="noreferrer"
                className="text-white-300 hover:text-blue-500 transition duration-300">
                <FaLinkedin />
            </a>

            <a
                href="https://github.com/Abdul-Rahuman-Mujeeb-AA"
                target="_blank"
                rel="noreferrer"
                className="text-white-300 hover:text-blue-500 transition duration-300">
                <FaGithub />
            </a>

            <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-white-300 hover:text-blue-500 transition duration-300">
                <FaFacebook />
            </a>

            <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-white-300 hover:text-blue-500 transition duration-300">
                <FaTwitter />
            </a>
        </div>
    </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-400">
            <p>
            © 2026 DevNova Technologies, All Rights Reserved. || Abdul Rahuman Mujeeb
            </p>
        </div>
    </div>
</footer>
);
};

export default Footer;
