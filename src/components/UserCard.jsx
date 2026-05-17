import { Link } from "react-router-dom";

const UserCard = ({ user }) => {
return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-2xl transition duration-300">

        <img
        src={user.image}
        alt={user.name}
        className="w-40 h-40 rounded-full mx-auto object-cover"/>

        <h2 className="text-xl font-bold mt-4 text-center">
        {user.name}
        </h2>

        <p className="text-gray-600 text-center mt-2">
        {user.email}
        </p>

        <p className="text-gray-600 text-center mt-2">
        {user.role}
        </p>

        <div className="text-center mt-4">
        <Link
            to={`/users/${user.id}`}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
            View Profile
        </Link>
        </div>

    </div>
    );
};

export default UserCard;