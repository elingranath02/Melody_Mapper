import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { signUpWithEmail, googleAuthentication } from "@/firebaseSource";
import googleIcon from "@/img/googleIcon.svg";

const formSchema = z
	.object({
		emailAddress: z.string().email(),
		password: z.string().min(8),
		passwordConfirm: z.string().min(8),
	})
	.refine(verifyPasswordsACB, {
		message: "Passwords do not match",
		path: ["passwordConfirm"],
	});

function verifyPasswordsACB(data) {
	return data.password === data.passwordConfirm;
}

export function SignUpView({ onSubmitForm }) {
	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			emailAddress: "",
			password: "",
			passwordConfirm: "",
		},
	});

	async function onSubmitFormACB(values) {
		const { emailAddress, password } = values;
		await signUpWithEmail(emailAddress, password);
	}

	return (
		<main className="flex flex-col items-center bg-[#226A81] min-h-screen">
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmitFormACB)} // Use the handler
					className="space-y-8 gap-4 max-w-md w-full"
				>
					<FormField
						control={form.control}
						name="emailAddress"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email address</FormLabel>
								<FormControl>
									<Input
										placeholder="john.doe@example.com"
										type="email"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password</FormLabel>
								<FormControl>
									<Input placeholder="Password" type="password" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="passwordConfirm"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password Confirm</FormLabel>
								<FormControl>
									<Input
										placeholder="passwordConfirm"
										type="password"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<Button
						type="submit"
						className="text-center justify-center mt-4 md:mt-9 px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg opacity-90 bg-[#053544] 
              font-bold"
					>
						Submit
					</Button>
				</form>
			</Form>

			<p className="mb-3">OR</p>

			<div className="space-y-8 gap-4 max-w-md w-full">
				<Button
					onClick={googleAuthentication}
					className="w-full flex items-center gap-2 text-center justify-center mt-4 md:mt-9 px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg opacity-90 bg-[#053544] 
              font-bold"
				>
					<img
						src={googleIcon}
						className="h-6 inline-block mr-1 w-5"
						alt="Google Logo"
					/>
					Sign Up with Google
				</Button>
			</div>
		</main>
	);
}
