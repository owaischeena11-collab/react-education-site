import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen">

      {/* HERO */}
      <div className="bg-blue-600 text-white text-center py-20 px-6">

        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Learn Skills Online 🚀
        </h1>

        <p className="text-lg mb-6">
          Upgrade your future with modern courses
        </p>

        <Link
          to="/courses"
          className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold"
        >
          Explore Courses
        </Link>

      </div>

      {/* BOXES */}
      <div className="grid md:grid-cols-3 gap-6 p-10">

        <div className="bg-white p-6 rounded shadow">
          Courses
        </div>

        <div className="bg-white p-6 rounded shadow">
          Teachers
        </div>

        <div className="bg-white p-6 rounded shadow">
          Practice
        </div>

      </div>

    </div>
  );
}

export default Home;