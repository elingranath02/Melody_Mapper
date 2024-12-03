// View is based on shadcn/ui example and tweaked to our liking
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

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

export function SignUpView() {
	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: "",
		},
	});

	// Define a submit handler.
	function onSubmitFormACB(values) {
		// Do something with the form values.
		console.log(values);
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-between">
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmitFormACB)}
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
					<Button type="submit" className="w-full">
						Submit
					</Button>
				</form>
			</Form>
		</main>
	);
}
