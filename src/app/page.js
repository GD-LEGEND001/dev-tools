"use client";

import { useState } from "react";
import UserProfile from "./components/UserProfile";
import Counter from "./components/Counter";

export default function Page() {
  const [user] = useState({
    name: "Kaleed",
    age: 25,
  });

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-center text-gray-800">
          React Debugging Sample
        </h1>

        <UserProfile name={user.name} age={user.age} />
        <Counter />
      </div>
    </main>
  );
}
