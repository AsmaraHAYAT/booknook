"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-yellow-700 mb-4">About BookNook</h2>
      <p className="text-lg mb-6">
        BookNook is a cozy online reading club for book lovers.  
        We share honest reviews, reading lists, and discussions about classic and modern literature.
        Join our community and rediscover your love for books!
      </p>
      <img
        src="book3.jpg"
        alt="Reading Club"
        className="rounded-2xl shadow-md mx-auto max-w-md"
      />
    </div>
  );
}
