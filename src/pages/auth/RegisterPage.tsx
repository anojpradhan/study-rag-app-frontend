import { useState } from "react";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/shared/password-input";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth-schema";

export function RegisterPage() {
  const [status, setStatus] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  function onSubmit() {
    setStatus(
      "Your details are valid. Account registration will be connected in the next phase.",
    );
  }

  return (
    <Card className="w-full max-w-md border border-border shadow-sm">
      <CardHeader className="space-y-2 pb-2">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Create your account
        </CardTitle>

        <CardDescription className="text-sm leading-6">
          Start organizing your learning materials and build your personal study
          space.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Full name
            </label>

            <Input
              id="name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              className="h-11"
              {...register("name")}
            />

            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email address
            </label>

            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              className="h-11"
              {...register("email")}
            />

            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>

            <PasswordInput
              id="password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />

            {errors.password && (
              <p className="text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium">
              Confirm password
            </label>

            <PasswordInput
              id="confirmPassword"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              {...register("confirmPassword")}
            />

            {errors.confirmPassword && (
              <p className="text-xs text-destructive">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-start gap-2">
              <input
                id="acceptTerms"
                type="checkbox"
                aria-invalid={!!errors.acceptTerms}
                className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary"
                {...register("acceptTerms")}
              />

              <label
                htmlFor="acceptTerms"
                className="text-sm leading-5 text-muted-foreground"
              >
                I agree to the Terms of Service and Privacy Policy.
              </label>
            </div>

            {errors.acceptTerms && (
              <p className="text-xs text-destructive">
                {errors.acceptTerms.message}
              </p>
            )}
          </div>

          {status && (
            <p
              role="status"
              className="rounded-lg border border-success/30 bg-success/5 p-3 text-sm text-success"
            >
              {status}
            </p>
          )}

          <Button type="submit" className="h-11 w-full">
            Create account
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
