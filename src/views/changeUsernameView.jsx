import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ChangeUsernameView({ model, onSaveChanges }) {
	const [username, setUsername] = useState(null);

	useEffect(() => {
		async function fetchUserAlias() {
			const userData = await model.firebase.readUserDataFromFirebase();
			setUsername(userData.userAlias);
		}

		fetchUserAlias();
	}, []);

	if (username === null) {
		return <div>Loading...</div>;
	}

	function updateUsernameToFirebaseACB() {
		onSaveChanges(username);
	}

	function handleUsernameChangeACB(e) {
		setUsername(e.target.value);
	}

	return (
			<Dialog>
				<DialogTrigger>Profile</DialogTrigger>
				<DialogContent className="sm:max-w-[425px]">
					<DialogHeader>
						<DialogTitle>Change username</DialogTitle>
						<DialogDescription>
							Make changes to your username here. Username is displayed
							alongside your score if you reach the leaderboard and can be seen
							by everyone. Click save when you're done.
						</DialogDescription>
					</DialogHeader>
					<div className="grid gap-4 py-4">
						<div className="grid grid-cols-4 items-center gap-4 text-white font-semibold">
							<Label htmlFor="name" className="text-right">
								Username
							</Label>
							<Input
								id="name"
								defaultValue={username}
								onChange={handleUsernameChangeACB}
								className="col-span-3 bg-[#86B8C7] border-transparent"
							/>
						</div>
					</div>
					<DialogFooter>
						<Button type="submit" onClick={updateUsernameToFirebaseACB}>
							Save changes
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
	);
}
