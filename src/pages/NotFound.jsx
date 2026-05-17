import { Link } from "react-router-dom";

const NotFound = () => {
return (
    <div className="flex flex-col justify-center items-center h-[70vh] text-center">

        <h1 className="text-8xl font-bold text-red-500">
        404
        </h1>

        <h2 className="text-4xl font-bold mt-4">
        Page Not Found
        </h2>

        <p className="text-gray-600 mt-4">
        The page you are looking for does not exist.
        </p>

        <Link
        to="/"
        className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
        Go Back Home
        </Link>

    </div>
    );
};

export default NotFound;