export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with Next.js",
      date: "2024-05-15",
      desc: "Learn the basics of Next.js, and start building your first app.",
    },
    {
      id: 2,
      title: "CSS Tips and Tricks",
      date: "2024-02-20",
      desc: "Improve your CSS skills with these handy tips and tricks.",
    },
  ];

  return (
    <section
      className="relative min-h-screen bg-cover bg-center px-6 py-16"
      style={{
        backgroundImage: "url('/images/bg.png')", // gunakan file dari public/images
      }}
    >
      {/* Overlay gelap tipis */}
      <div className="absolute inset-0 bg-[#694537]/50"></div>

      <main className="relative z-10 container mx-auto">
        <h2 className="text-2xl font-bold text-soft-brown text-center mb-10">
          Blog Posts
        </h2>

        <div className="space-y-8 max-w-3xl mx-auto">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="border-b border-soft-brown pb-6"
            >
              <p className="text-sm text-gray-300">{post.date}</p>
              <h3 className="text-xl text-soft-brown font-semibold mt-1">
                {post.title}
              </h3>
              <p className="text-gray-200 mt-2">{post.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </section>
  );
}
