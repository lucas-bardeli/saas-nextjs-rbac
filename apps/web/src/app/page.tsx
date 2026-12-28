import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-2">
      <p className="text-lg font-semibold">Hello, World!</p>
      <Link
        href="/auth/sign-in"
        className="text-foreground font-medium hover:underline"
      >
        Sign in
      </Link>
      <Link
        href="/auth/sign-up"
        className="text-foreground font-medium hover:underline"
      >
        Sign up
      </Link>
    </div>
  );
}
