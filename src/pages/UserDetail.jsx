import { useParams, useNavigate, Navigate } from "react-router-dom";
import { users } from "../data/users";
const UserDetail = () => {
const { id } = useParams();
const navigate = useNavigate();

const user = users.find(
    (u) => u.id === Number(id)
    );

if (!user) {
return <Navigate to="*" />
}

return (
    <div className="max-w-4xl mx-auto py-10">

        <div className="bg-white rounded-2xl shadow-xl p-10">

        <img
            src={user.image}
            alt={user.name}
            className="w-40 h-40 rounded-full mx-auto object-cover"/>

        <h1 className="text-4xl font-bold text-center mt-6">
            {user.name}
        </h1>

        <p className="text-center text-gray-600 mt-2">
            {user.email}
        </p>

        <p className="mt-8 text-lg leading-8 text-gray-700 text-center">
            {user.bio}
        </p>

        <div className="text-center mt-8">

            <button
            onClick={() => navigate("/users")}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
            Back to Users
            </button>

        </div>

    </div>

    </div>
);
};

export default UserDetail;