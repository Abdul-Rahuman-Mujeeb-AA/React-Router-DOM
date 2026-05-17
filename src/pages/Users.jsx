import { users } from "../data/users";
import UserCard from "../components/UserCard";

const Users = () => {
return (
<div className="max-w-7xl mx-auto py-10">

        <h1 className="text-4xl font-bold mb-10 text-center">
        Users
        </h1>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {users.map((user) => (
            <UserCard
            key={user.id}
            user={user} />
        ))}

    </div>

</div>
    );
};

export default Users;