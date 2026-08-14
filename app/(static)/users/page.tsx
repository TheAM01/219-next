import UserCard from "@/components/UserCard";
import { User } from "@/types/user";

async function wait(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function UsersPage() {

	await wait(5000);
	const res = await fetch("https://jsnplaceholder.typicode.com/users");
	const users: User[] = await res.json();

    return (
		<section className="bg-stone-800 flex flex-col p-4 m-4 gap-4 text-white">

			{users.map(u => (
				<UserCard user={u} key={u.id} />
			))}

		</section>
	);
}