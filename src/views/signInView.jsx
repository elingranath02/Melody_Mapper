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
import { testWriteToDatabase } from "@/firebaseModel";

const formSchema = z.object({
  emailAddress: z.string().email(),
  password: z.string().min(8),
});

export function SignInView({ onSubmitForm }) {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailAddress: "",
      password: "",
      passwordConfirm: "",
    },
  });

  function onSubmitFormACB(values) {
    onSubmitForm(values);
  }

  function onGoogleAuthenticationACB() {
    onGoogleAuth();
  }

  return (
    <main className="flex flex-col items-center justify-between">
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
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </form>
      </Form>

      <p className="mb-3">OR</p>

      <div className="space-y-8 gap-4 max-w-md w-full">
        <Button
          onClick={onGoogleAuthenticationACB}
          className="w-full flex items-center gap-2"
        >
          <img
            src={googleIcon}
            className="h-6 inline-block mr-1 w-5"
            alt="Google Logo"
          />
          Sign in with Google
        </Button>
      </div>
    </main>
  );
}
