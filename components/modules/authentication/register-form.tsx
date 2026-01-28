"use client";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { User } from "@/types";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 character.")
    .max(32, "Name must be at most 32 character."),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password must be at most 32 characters"),
});

export function RegisterForm({ ...props }: React.ComponentProps<typeof Card>) {
  const handleGoogleSignUp = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
      callbackURL: typeof window !== 'undefined' ? window.location.origin : "http://localhost:3000",
    });
  // console.log(data);
  }

  const defaultUser: User = {
    name: '',
    email: '',
    password: '',
  }

  const form = useForm({
    defaultValues: defaultUser,
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({value}) => {
      console.log("Submit Clicked...",value);
      const toastId = toast.loading("Creating user.");
      try{
        const { data, error } = await authClient.signUp.email(value);
        if(error){
          toast.error(error.message, { id: toastId });
          return;
        }
        toast.success("User Created Successfully", { id: toastId });
      }catch(error){
        toast.error("Something went wrong, please try again", { id: toastId });
      }
    }  })

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="login-form" onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}>

          <FieldGroup>
            <form.Field 
              name="name"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                    <Input
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
            <form.Field 
              name="email"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <Input
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
            <form.Field 
              name="password"
              children={(field) => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                return (
                  <Field>
                    <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                    <Input
                      type="text"
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Field>
        <Button form="login-form" type="submit">Submit</Button>
            <Button 
              onClick={() => handleGoogleSignUp()}
              variant="outline" 
              type="button">
              Continue with Google
            </Button>
            <FieldDescription className="text-center">
              Already have an account? <a href="#">Sign in</a>
            </FieldDescription>
          </Field>
      </CardFooter>
    </Card>
  )
}
