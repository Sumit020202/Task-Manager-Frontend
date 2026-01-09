import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState("");
  const [allTasks, setAllTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('https://task-manager-backend-jm1c.onrender.com/api/tasks');
      const data = await response.json();
      if (Array.isArray(data)) {
        setAllTasks(data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setAllTasks([]);
    }
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('https://task-manager-backend-jm1c.onrender.com/api/tasks');
        const data = await response.json();
        if (Array.isArray(data)) {
          setAllTasks(data);
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setAllTasks([]);
      }
    };

    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`https://task-manager-backend-jm1c.onrender.com/api/tasks/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      alert(data.message);

      await fetchTasks();
    } catch (error) {
      console.error("Delete Error:", error);
      alert("डिलीट करने में एरर!");
    }
  };

  const handleButtonClick = async () => {
    if (!task) return alert("Please type something");

    try {
      const response = await fetch('https://task-manager-backend-jm1c.onrender.com/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ taskName: task })
      });

      if (response.ok) {
        const data = await response.json();
        alert("Success: " + data.message);

        await fetchTasks();
        setTask("");
      } else {
        alert("Server error: " + response.status);
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("कनेक्शन एरर!");
    }
  };

  const handleEdit = async (id, oldName) => {
    const newName = prompt("टास्क बदलें:", oldName);
    if (!newName || newName.trim() === "") return alert("Please enter a valid task name");

    try {
      const response = await fetch(`https://task-manager-backend-jm1c.onrender.com/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newTaskName: newName.trim() })
      });

      if (response.ok) {
        const data = await response.json();
        alert("Success: " + data.message);
        await fetchTasks();
      } else {
        alert("Server error: " + response.status);
      }
    } catch (error) {
      console.error("Edit Error:", error);
      alert("एडिट करने में एरर!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-5">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Task Manager 2026</h1>

        <div className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="यहाँ टास्क लिखें..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
          />
          <button
            onClick={handleButtonClick}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition duration-200 shadow-md hover:shadow-lg"
          >
            Add Task
          </button>
        </div>

        <ul className="space-y-4">
          {allTasks.map((t, index) => (
            <li key={t._id || index} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition duration-200">
              <span className="text-gray-700 font-medium min-w-0 flex-1">{t.taskName}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(t._id, t.taskName)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-sm hover:shadow-md"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTask(t._id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-sm hover:shadow-md"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;