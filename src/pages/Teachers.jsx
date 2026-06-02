import TeacherCard from "../components/TeacherCard";
import teachers from "../data/teachers";

function Teachers() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">
        Teachers
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {teachers.map((t) => (
          <TeacherCard key={t.id} {...t} />
        ))}
      </div>
    </div>
  );
}

export default Teachers;