import React from 'react';
import TodoItem from './TodoItem';
import { AnimatePresence, motion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';

const TodoList = ({ tasks, onToggle, onDelete, onEdit }) => {
  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
          <ClipboardList className="h-12 w-12 text-gray-400 dark:text-gray-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">No tasks found</h3>
        <p className="text-gray-500 dark:text-gray-500 mt-2 max-w-xs">
          Looks like you're all caught up! Add a new task to get started.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TodoList;
