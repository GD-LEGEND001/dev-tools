"use client";

export default function UserProfile({ name, age }) {
  return (
    <section className="border rounded-lg p-4 bg-gray-50">
      <h2 className="text-lg font-medium text-gray-700 mb-2">
        User Profile
      </h2>
      <p className="text-gray-600">
        <span className="font-semibold">Name:</span> {name}
      </p>
      <p className="text-gray-600">
        <span className="font-semibold">Age:</span> {age}
      </p>
    </section>
  );
}
