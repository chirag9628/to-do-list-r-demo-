import React, { useState, useEffect, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filter from './components/Filter';
import SearchBar from './components/SearchBar';
import { Sun, Moon, CheckCircle2, ListTodo } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editTask, setEditTask] = useState(null);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', false);

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle adding or updating tasks
  const handleAddOrUpdateTask = (taskData) => {
    if (editTask) {
      setTasks(tasks.map((t) => (t.id === editTask.id ? taskData : t)));
      toast.success('Task updated successfully!');
      setEditTask(null);
    } else {
      setTasks([taskData, ...tasks]);
      toast.success('Task added successfully!');
    }
  };

  // Toggle task completion
  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
    const task = tasks.find(t => t.id === id);
    if (!task.completed) {
      toast.success('Task completed!', { icon: '🎉' });
    }
  };

  // Delete task with confirmation
  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter((task) => task.id !== id));
      toast.error('Task deleted');
    }
  };

  // Set task to be edited
  const handleEditTask = (task) => {
    setEditTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditTask(null);
  };

  // Filtered and Searched tasks
  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
      })
      .filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [tasks, filter, searchQuery]);

  // Task Stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 py-8 px-4 sm:px-6 lg:px-8">
      <Toaster position="bottom-right" reverseOrder={false} />
      
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 p-2.5 rounded-2xl shadow-lg shadow-primary-500/30">
              <ListTodo className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                My <span className="text-primary-600">Tasks</span>
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                {stats.completed} of {stats.total} tasks completed
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 transition-all active:scale-90"
          >
            {isDarkMode ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
          </button>
        </header>

        {/* Task Form */}
        <TodoForm
          onSubmit={handleAddOrUpdateTask}
          editTask={editTask}
          onCancelEdit={handleCancelEdit}
        />

        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <Filter filter={filter} setFilter={setFilter} />
        </div>

        {/* Stats Row (Mini) */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <p className="text-2xl font-bold text-primary-600">{stats.total}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Total</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <p className="text-2xl font-bold text-green-500">{stats.completed}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Done</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Pending</p>
          </div>
        </div>

        {/* List */}
        <TodoList
          tasks={filteredTasks}
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
          onEdit={handleEditTask}
        />

        {/* Footer info */}
        <footer className="mt-12 text-center text-gray-400 dark:text-gray-600 text-sm">
          <p>© 2026 Modern To-Do App • Built with React & Tailwind</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
