function TeacherCard(props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">

      <h2 className="text-xl font-bold mb-2">
        {props.name}
      </h2>

      <p className="text-gray-700">
        Subject: {props.subject}
      </p>

      <p className="text-gray-700">
        Experience: {props.experience}
      </p>

    </div>
  );
}

export default TeacherCard;