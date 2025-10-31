"use client";

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-yellow-700 mb-4">
        Join Our Reading Club
      </h2>
      <p className="text-lg mb-6 text-gray-700">
        Want to become a BookNook member? Fill out the form below and start your reading journey!
      </p>

      <form className="flex flex-col space-y-4 bg-white p-6 rounded-2xl shadow-md">
        {/* Name Field */}
        <div className="text-left">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            className="border border-gray-300 p-2 w-full rounded-md focus:ring-2 focus:ring-yellow-700 outline-none"
          />
        </div>

        {/* Email Field */}
        <div className="text-left">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Your Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            className="border border-gray-300 p-2 w-full rounded-md focus:ring-2 focus:ring-yellow-700 outline-none"
          />
        </div>

        {/* Membership Type */}
        <div className="text-left">
          <label
            htmlFor="membership"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Membership Type
          </label>
          <select
            id="membership"
            name="membership"
            className="border border-gray-300 p-2 w-full rounded-md focus:ring-2 focus:ring-yellow-700 outline-none"
          >
            <option value="">Choose Membership Type</option>
            <option value="reader">Reader</option>
            <option value="reviewer">Reviewer</option>
            <option value="club-member">Book Club Member</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-yellow-700 text-white p-2 rounded-md hover:bg-yellow-800 transition"
        >
          Join Now
        </button>
      </form>
    </div>
  );
}
