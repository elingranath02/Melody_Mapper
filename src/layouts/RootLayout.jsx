import { NavLink, Outlet } from "react-router-dom";
import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { ChangeUsernameView } from "@/views/changeUsernameView";

const RootLayout = observer(function RootLayoutRender({ model }) {
	const [menuOpen, setMenuOpen] = useState(false);
	const location = useLocation();

	const gameOrResult = useMemo(
		() =>
			location.pathname.includes("/game") ||
			location.pathname.includes("/result"),
		[location.pathname]
	);

	async function signOutClickedACB(e) {
		await model.firebase.logOutUser();
	}

	function setNewUsernameACB(newAlias) {
		model.setAlias(newAlias);
		model.firebase.saveToFirebase();
	}

	return (
		<div>
			{!gameOrResult ? (
				<header className="bg-[#488CA0] sticky top-0 z-50 text-white">
					<nav className="flex">
						{/* Navigation bar for larger screens */}
						<div className="hidden md:flex flex-row justify-between flex-auto my-3 mx-6 font-bold">
							<div className="space-x-6">
								<NavLink to="/" className="baloo-2 text-2xl">
									MelodyMapper
								</NavLink>
								<NavLink to="/leaderboard">Leaderboard</NavLink>
								<NavLink to="/howtoplay">How To Play</NavLink>
								<NavLink to="/about">About Us</NavLink>
							</div>
							<div className="space-x-6 my-1">
								{model.email && model.accessToken ? (
									<>
										<ChangeUsernameView
											model={model}
											onSaveChanges={setNewUsernameACB}
										/>
										<a href="/" onClick={signOutClickedACB}>
											Sign Out
										</a>
									</>
								) : (
									<>
										<NavLink to="/signin">Sign In</NavLink>
										<NavLink to="/signup">Sign Up</NavLink>
									</>
								)}
							</div>
						</div>

						{/* Navigation bar for smaller screens */}
						<div className="md:hidden flex flex-row justify-between my-3 flex-auto mx-3">
							<div className="space-x-6">
								<NavLink to="/" className="baloo-2 font-bold text-xl">
									MelodyMapper
								</NavLink>
							</div>

							{/* Hamburger menu */}
							<div className="my-1">
								<button
									className="relative w-5 h-5 flex flex-col justify-center items-center gap-1"
									onClick={() => setMenuOpen(!menuOpen)}
								>
									<div
										className={`w-6 h-0.5 rounded-full bg-white ${
											menuOpen ? "rotate-45 absolute transition" : ""
										}`}
									/>
									<div
										className={`w-6 h-0.5 rounded-full bg-white ${
											menuOpen ? " opacity-0" : ""
										}`}
									/>
									<div
										className={`w-6 h-0.5 rounded-full bg-white ${
											menuOpen ? "-rotate-45 absolute transition" : ""
										}`}
									/>
								</button>
							</div>

							{menuOpen && (
								<div className="flex flex-col gap-5 items-center p-6 absolute top-11 w-full left-0 z-10 backdrop-blur-md text-white font-bold text-2xl bg-[#488CA0]">
									<NavLink to="/leaderboard" onClick={() => setMenuOpen(false)}>
										Leaderboard
									</NavLink>
									<NavLink to="/howtoplay" onClick={() => setMenuOpen(false)}>
										How To Play
									</NavLink>
									<NavLink to="/about" onClick={() => setMenuOpen(false)}>
										About Us
									</NavLink>
									{model.email && model.accessToken ? (
										<>
											<ChangeUsernameView
												model={model}
												onSaveChanges={setNewUsernameACB}
											/>
											<a
												href="/"
												onClick={() => {
													signOutClickedACB;
													setMenuOpen(false);
												}}
											>
												Sign Out
											</a>
										</>
									) : (
										<>
											<NavLink to="/signin" onClick={() => setMenuOpen(false)}>
												Sign In
											</NavLink>
											<NavLink to="/signup" onClick={() => setMenuOpen(false)}>
												Sign Up
											</NavLink>
										</>
									)}
								</div>
							)}
						</div>
					</nav>
				</header>
			) : null}

			<main className="bg-[#226A81] min-h-screen">
				<Outlet />
			</main>
		</div>
	);
});

export default RootLayout;
