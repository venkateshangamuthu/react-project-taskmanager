import React, { useState, useEffect } from 'react';

// --- SUB-COMPONENT: Task Card (Reusable UI Component) ---
function TaskCard({ task, onDelete }) {
  return (
    <div className="flex items-center justify-between p-4 mb-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        <p className="text-sm text-gray-600">{task.description}</p>
        <span className={`inline-block px-2 py-1 mt-2 text-xs font-semibold rounded ${
          task.priority === 'High' ? 'bg-red-100 text-red-800' :
          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {task.priority} Priority
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="px-3 py-1.5 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        Delete
      </button>
    </div>
  );
}

// --- SUB-COMPONENT: Task Form (Handles Inputs & Validation) ---
function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Low');
  const [errors, setErrors] = useState({});

  // Form Validation Logic
  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Task title is required.';
    } else if (title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters long.';
    }
    
    if (!description.trim()) {
      newErrors.description = 'Description is required.';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Create new task object
      const newTask = {
        id: Date.now(), // Simple unique ID generation
        title: title.trim(),
        description: description.trim(),
        priority
      };
      
      onAddTask(newTask);
      
      // Reset form fields
      setTitle('');
      setDescription('');
      setPriority('Low');
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded-xl shadow-md border border-gray-100 mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Task</h2>
      
      {/* Title Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Study React Hooks"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
            errors.title ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
          }`}
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      {/* Description Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to be done?"
          rows="3"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
            errors.description ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
          }`}
        />
        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
      </div>

      {/* Priority Dropdown */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-200"
      >
        Add Task
      </button>
    </form>
  );
}

// --- MAIN COMPONENT: App Container ---
export default function App() {
  // Hook 1: useState for managing tasks state
  // Initializes with data from localStorage if available
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('react_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Hook 2: useEffect to sync state updates to localStorage
  useEffect(() => {
    localStorage.setItem('react_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handler to add a task
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Handler to delete a task
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto md:max-w-2xl">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            Task Manager
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Keep track of your daily workflows efficiently.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-5 md:gap-6">
          {/* Left Side: Form Component */}
          <div className="md:col-span-2">
            <TaskForm onAddTask={handleAddTask} />
          </div>

          {/* Right Side: Task Dynamic List Rendering */}
          <div className="md:col-span-3">
            <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Your Tasks</h2>
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {tasks.length} Total
                </span>
              </div>

              {tasks.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No tasks available. Add some to get started!</p>
              ) : (
                // Dynamic rendering using map()
                <div className="max-h-[400px] overflow-y-auto pr-1">
                  {tasks.map((task) => (
                    <TaskCard 
                      key={task.id} 
                      task={task} 
                      onDelete={handleDeleteTask} 
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
