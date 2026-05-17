import React from "react";
import axios from "./../node_modules/axios/lib/axios";

const EditFrom = ({ editForm, setEditForm, setTodos, todos }) => {
  const updatedTodo = todos.find((todo) => todo._id === editForm._id);

  console.log("EditFrom received editTask:", updatedTodo);
  const handleSubmit = (e) => {
    e.preventDefault();
    const previousTodos = [...todos];
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo._id === editForm._id ? { ...todo, task: editForm } : todo,
      ),
    );
    axios
      .put(`http://localhost:3000/api/todos/${editForm._id}`, {
        task: editForm,
      })
      .then((response) => {
        console.log("Todo updated:", response.data);
      })
      .catch((error) => {
        setTodos(previousTodos);
        console.error("Error updating todo:", error);
      });
    console.log("Edit form submitted with value:", editForm);
  };
  return (
    <form onSubmit={handleSubmit} class="max-w-sm mx-auto space-y-4">
      <div>
        <label
          for="visitors"
          class="block mb-2.5 text-sm font-medium text-heading"
        >
          Edit Task
        </label>
        <input
          type="text"
          id="visitors"
          class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder=""
          required
          value={editForm}
          onChange={(e) => setEditForm(e.target.value)}
        />
        <button
          type="submit"
          class=" text-white rounded-xl flex justify-self-end mt-1 bg-green-500 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-base text-sm px-5 py-2.5 text-center"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export default EditFrom;
