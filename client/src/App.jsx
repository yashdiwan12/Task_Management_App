import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    taskId: '',
    employeeName: '',
    taskTitle: '',
    completed: 'Not completed'
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  // Handle dark mode toggle
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.taskId || !formData.employeeName || !formData.taskTitle) {
      setMessage({ text: 'Task ID, Employee Name, and Title are required.', type: 'error' });
      return;
    }

    if (tasks.length >= 10) {
      setMessage({ text: 'Maximum limit of 10 tasks reached. Cannot add more.', type: 'error' });
      return;
    }
    
    setLoading(true);
    try {
      // Create new task object
      const newTask = {
        _id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString()
      };
      
      // Update state and localStorage
      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      
      // Success handling
      setMessage({ text: 'Task submitted successfully!', type: 'success' });
      setFormData({
        taskId: '',
        employeeName: '',
        taskTitle: '',
        completed: 'Not completed'
      });
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (error) {
      console.error('Error saving task:', error);
      setMessage({ text: 'Error saving task to local storage.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4ff] to-[#e5eaf5] dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-4xl relative">
        <div className="absolute right-0 top-0 mt-[-2rem] sm:mt-0">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-indigo-100 text-indigo-600 dark:bg-gray-800 dark:text-yellow-400 hover:bg-indigo-200 dark:hover:bg-gray-700 transition-colors shadow-sm"
            title="Toggle Dark Mode"
            type="button"
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <h1 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-8 tracking-tight mt-6 sm:mt-0">
          Task Management
        </h1>
        
        {/* Task Form Card */}
        <div className="glass rounded-2xl p-8 mb-10 transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Create New Task</h2>
          
          {message.text && (
            <div className={`p-4 rounded-lg mb-6 transition-opacity duration-300 ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-800' : 'bg-red-100 text-red-800 border border-red-200 dark:bg-red-900/50 dark:text-red-200 dark:border-red-800'}`}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Task ID *</label>
                <input
                  type="text"
                  name="taskId"
                  value={formData.taskId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white dark:bg-gray-700 dark:text-white bg-opacity-90"
                  placeholder="e.g. TSK-001"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Employee Name *</label>
                <input
                  type="text"
                  name="employeeName"
                  value={formData.employeeName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white dark:bg-gray-700 dark:text-white bg-opacity-90"
                  placeholder="e.g. Jane Doe"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Task Title *</label>
                <input
                  type="text"
                  name="taskTitle"
                  value={formData.taskTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white dark:bg-gray-700 dark:text-white bg-opacity-90"
                  placeholder="e.g. Requirement Analysis"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Task Status *</label>
                <select
                  name="completed"
                  value={formData.completed}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white dark:bg-gray-700 dark:text-white bg-opacity-90 cursor-pointer"
                >
                  <option value="Completed">Completed</option>
                  <option value="Partial">Partial</option>
                  <option value="Not completed">Not completed</option>
                </select>
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-md disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? 'Submitting...' : 'Submit Task'}
              </button>
            </div>
          </form>
        </div>
        
        {/* Submitted Tasks Table Card */}
        <div className="glass rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">Submitted Tasks ({tasks.length}/10)</h2>
          
          <div className="overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-700">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50">
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Task ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Employee Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Task Title
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Task Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800/30 divide-y divide-gray-100 dark:divide-gray-700">
                {tasks.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500 dark:text-gray-400 font-medium">
                      No tasks found. Submit one above to get started!
                    </td>
                  </tr>
                ) : (
                  tasks.map((task) => (
                    <tr key={task._id} className="hover:bg-indigo-50 dark:hover:bg-gray-700/50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-gray-100">
                        {task.taskId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-300">
                        {task.employeeName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-md bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                          {task.taskTitle}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-md ${task.completed === 'Completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200' : task.completed === 'Partial' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'}`}>
                          {task.completed}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
