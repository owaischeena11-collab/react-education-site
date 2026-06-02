import { useState } from "react";

function Dashboard() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const toggle = (i) => {
    const copy = [...tasks];
    copy[i].done = !copy[i].done;
    setTasks(copy);
  };

  const remove = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  return (
    <div className="p-10 max-w-xl mx-auto">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Student Dashboard 📊
      </h1>

      <div className="flex gap-2 mb-6">

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="Enter task"
        />

        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>

      </div>

      {tasks.map((t, i) => (
        <div
          key={i}
          className="bg-white p-3 mb-2 flex justify-between shadow rounded"
        >

          <span className={t.done ? "line-through" : ""}>
            {t.text}
          </span>

          <div className="flex gap-2">

            <button
              onClick={() => toggle(i)}
              className="text-green-600"
            >
              ✔
            </button>

            <button
              onClick={() => remove(i)}
              className="text-red-600"
            >
              ✖
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}

export default Dashboard;