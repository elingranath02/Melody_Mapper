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

import googleIcon from "@/img/googleIcon.svg";

const formSchema = z
  .object({
    emailAddress: z.string().email("Please enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters long."),
    passwordConfirm: z
      .string()
      .min(8, "Password must be at least 8 characters long."),
  })
  .refine(verifyPasswordsCB, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
  });

function verifyPasswordsCB(data) {
  return data.password === data.passwordConfirm;
}

export function SignUpView({ onSubmitForm, onGoogleAuth, errorMessage }) {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailAddress: "",
      password: "",
      passwordConfirm: "",
    },
  });

  function onSubmitFormCB(values) {
    onSubmitForm(values);
  }

  function onGoogleAuthCB() {
    onGoogleAuth();
  }

  return (
    <main className="flex flex-col items-center text-white font-semibold">
      <h2 className="text-center text-[75px] text-white baloo-2 mt-10">
        Sign up
      </h2>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmitFormCB)}
          className="space-y-8 gap-4 mt-5 max-w-sm md:max-w-md w-full"
        >
          <FormField
            control={form.control}
            name="emailAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">Email address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="john.doe@example.com"
                    type="email"
                    {...field}
                    className="bg-[#86B8C7] border-transparent"
                  />
                </FormControl>
                <FormMessage>
                  {errorMessage.errorCode == "auth/email-already-in-use"
                    ? errorMessage.errorPrompt
                    : form.formState.errors.emailAddress?.message}
                </FormMessage>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">Password</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Password"
                    type="password"
                    {...field}
                    className="bg-[#86B8C7] border-transparent"
                  />
                </FormControl>
                <FormMessage></FormMessage>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="passwordConfirm"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">Password Confirm</FormLabel>
                <FormControl>
                  <Input
                    placeholder="passwordConfirm"
                    type="password"
                    {...field}
                    className="bg-[#86B8C7] border-transparent"
                  />
                </FormControl>
                <FormMessage></FormMessage>
              </FormItem>
            )}
          />
          {errorMessage.errorCode == "auth/general-error" ? (
            <p className="font-semibold text-center">
              {errorMessage.errorPrompt}
            </p>
          ) : null}
          <Button
            type="submit"
            disabled={!form.formState.isValid || form.formState.isSubmitting}
            className="flex items-center text-center justify-center mt-4 md:mt-9 px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg opacity-90 bg-[#053544] 
						font-bold mx-auto"
          >
            {form.formState.isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Form>

      <p className="my-5">OR</p>

      <div className="space-y-8 gap-4 max-w-md w-full">
        <Button
          onClick={onGoogleAuthCB}
          className="w-72 flex items-center gap-2 text-center justify-center px-7 py-3 hover:scale-125 transition-transform rounded-3xl text-lg opacity-90 bg-[#053544] 
					font-bold mx-auto"
        >
          <img
            src={googleIcon}
            className="h-6 inline-block mr-1 w-5"
            alt="Google Logo"
          />
          Sign Up with Google
        </Button>
        {errorMessage.errorCode == "auth/popup-closed-by-user" ? (
          <p className="font-semibold text-center">
            {errorMessage.errorPrompt}
          </p>
        ) : null}
      </div>
    </main>
  );
}
