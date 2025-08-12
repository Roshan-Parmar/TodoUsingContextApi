import { nanoid } from 'nanoid';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { contextApi } from '../Wrapper.jsx'; // Adjust the import path as necessary

const Create = () => {
  const [todo, settodo] = useContext(contextApi); // Use context to get todo and settodo
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitHandler = (data) => {
    data.id = nanoid();
    data.iscompleted = false;
    const copytodo = [...todo];
    copytodo.push(data);
    settodo(copytodo);
    toast.success('Todo created successfully!');
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="bg-white p-6 rounded-2xl shadow-lg max-w-md mx-auto mt-6 space-y-4"
    >
      <h2 className="text-2xl font-bold text-indigo-600 text-center">
        Create Todo
      </h2>

      <div>
        <input
          {...register('title', {
            required: 'Title could not be empty..',
          })}
          type="text"
          placeholder="Enter the title"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors?.title
              ? 'border-red-500 focus:ring-red-400'
              : 'border-gray-300 focus:ring-indigo-400'
          }`}
        />
        {errors?.title && (
          <small className="text-red-500 mt-1 block">
            {errors.title.message}
          </small>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition"
      >
        Click to submit...
      </button>
    </form>
  );
};

export default Create;
