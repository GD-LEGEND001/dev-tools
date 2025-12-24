"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="border rounded-lg p-4 bg-gray-50 space-y-3">
      <h2 className="text-lg font-medium text-gray-700">
        Counter
      </h2>

      <p className="text-gray-600">
        Count: <span className="font-semibold">{count}</span>
      </p>

      <button
        onClick={() => setCount(prev => prev + 1)}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        Increase
      </button>
    </section>
  );
}
