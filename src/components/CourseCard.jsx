function CourseCard(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">

      <h2 className="text-xl font-bold mb-2">
        {props.name}
      </h2>

      <p className="text-gray-700">
        Instructor: {props.instructor}
      </p>

      <p className="text-gray-700">
        Duration: {props.duration}
      </p>

      <p className="text-green-600 font-bold mt-2">
        {props.price}
      </p>

    </div>
  );
}

export default CourseCard;