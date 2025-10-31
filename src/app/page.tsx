"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-yellow-700 mb-4">
        Welcome to BookNook
      </h2>
      <p className="text-lg mb-8">
        Dive into the world of stories, reviews, and timeless literature.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <img
          src="book1.jpg"
          alt="Book Cover 1"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
        <img
          src="book2.jpg"
          alt="Book Cover 2"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
        <img
          src="reading.jpg"
          alt="Book Cover 3"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
      </div>
    </div>
  );
}
