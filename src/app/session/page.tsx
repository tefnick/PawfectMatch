import { auth } from "@/auth";
import ClientSession from "@/components/ClientSession";

export default async function SessionPage() {
  const session = await auth();
  return (
    <div className="mt-6 grid gap-4 sm:mt-10 lg:grid-cols-2">
      <div className="min-w-0 overflow-auto rounded-xl bg-green-50 p-4 shadow-lg sm:p-8">
        <h3 className="text-3xl font-bold">Server session data:</h3>
        {session ? (
          <div>
            <pre>{JSON.stringify(session, null, 2)}</pre>
          </div>
        ) : (
          <div>
            <p>Sign in to see who you have liked and who has liked you</p>
          </div>
        )}
      </div>
      <ClientSession />
    </div>
  );
}
