import { toast } from 'react-toastify';
import { useContext } from 'react';
import { contextApi } from '../Wrapper.jsx'; // Adjust the import path as necessary
const Read = () => {
   const [todo, settodo] = useContext(contextApi);
  const onDelete = (id) => {
    const filtered = todo.filter((t) => t.id !== id);
    settodo(filtered);
    toast.error("Todo deleted successfully!");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md mx-auto mt-6">
      <h2 className="text-xl font-semibold text-indigo-600 mb-4">Todo List</h2>
      {todo.length === 0 ? <p className="text-gray-500 text-center">No todos yet...</p> : (
        <ol className="space-y-3">
          {todo.map((elem) => (
            <li
              key={elem.id}
              className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-800">{elem.title}</span>
              <button
                onClick={() => onDelete(elem.id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default Read;