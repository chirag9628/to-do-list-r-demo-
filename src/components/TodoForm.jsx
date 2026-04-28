import React, { useState, useEffect } from 'react';
import { Plus, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TodoForm = ({ onSubmit, editTask, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  // Populate form if editing
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setPriority(editTask.priority);
      setDueDate(editTask.dueDate || '');
    } else {
      setTitle('');
      setPriority('Medium');
      setDueDate('');
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      id: editTask ? editTask.id : Date.now(),
      title,
      priority,
      dueDate,
      completed: editTask ? editTask.completed : false,
    });

    setTitle('');
    setPriority('Medium');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-8 border border-gray-100 dark:border-gray-700 transition-all">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-1.5">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Task Title</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority</label>
            <select
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 transition-all"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 transition-all"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <div className="flex space-x-2 pt-2">
          <button
            type="submit"
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all active:scale-95 shadow-md shadow-primary-500/20"
          >
            {editTask ? (
              <>
                <Check className="h-5 w-5" />
                <span>Update Task</span>
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                <span>Add Task</span>
              </>
            )}
          </button>
          
          {editTask && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TodoForm;
