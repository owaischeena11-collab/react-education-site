import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

function Courses() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">
        Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((c) => (
          <CourseCard key={c.id} {...c} />
        ))}
      </div>
    </div>
  );
}

export default Courses;