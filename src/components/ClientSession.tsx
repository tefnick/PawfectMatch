"use client";

import { useSession } from "next-auth/react";

export default function ClientSession() {
  const session = useSession();
  return (
    <div className="min-w-0 overflow-auto rounded-xl bg-blue-50 p-4 shadow-lg sm:p-8">
      <h3 className="text-3xl font-bold">Client session data:</h3>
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
  );
}
