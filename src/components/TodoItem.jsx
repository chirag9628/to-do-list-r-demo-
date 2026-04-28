import React from 'react';
import { Trash2, Edit2, CheckCircle, Circle, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const TodoItem = ({ task, onToggle, onDelete, onEdit }) => {
  const priorityColors = {
    High: 'priority-high',
    Medium: 'priority-medium',
    Low: 'priority-low',
  };

  const priorityIcons = {
    High: <AlertCircle className="h-3.5 w-3.5 mr-1" />,
    Medium: null,
    Low: null,
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between hover:shadow-md transition-all mb-3 overflow-hidden relative"
    >
      {/* Priority Indicator Strip */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
        task.priority === 'High' ? 'bg-red-500' : 
        task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
      }`} />

      <div className="flex items-center flex-1 min-w-0 ml-1">
        <button
          onClick={() => onToggle(task.id)}
          className={`flex-shrink-0 transition-colors duration-200 ${
            task.completed ? 'text-green-500' : 'text-gray-300 dark:text-gray-600 hover:text-primary-400'
          }`}
        >
          {task.completed ? (
            <CheckCircle className="h-6 w-6 fill-current" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>

        <div className="ml-4 flex-1 min-w-0">
          <h3 className={`text-base font-semibold truncate ${task.completed ? 'task-completed' : 'text-gray-800 dark:text-gray-100'}`}>
            {task.title}
          </h3>
          
          <div className="flex flex-wrap gap-2 mt-1.5 items-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
              {priorityIcons[task.priority]}
              {task.priority}
            </span>
            
            {task.dueDate && (
              <span className="inline-flex items-center text-xs text-gray-500 dark:text-gray-400">
                <Calendar className="h-3.5 w-3.5 mr-1" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-1 ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all"
          title="Edit Task"
        >
          <Edit2 className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
          title="Delete Task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default TodoItem;
