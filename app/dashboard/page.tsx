import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function Dashboard() {
  await auth.protect();

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Your dashboard</h1>
        <UserButton />
      </div>
      <p className="mt-4">You have no bookings yet.</p>
    </main>
  );
}
