import React, { useState, useEffect } from "react";
import axios from "./../node_modules/axios/lib/axios";
import Editform from "../components/EditForm";

const Home = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);
  const toggleEditForm = (index) => {
    setShowEditForm(!showEditForm);
    console.log("Toggling edit form for index:", todos[index]);
    if (todos[index]) {
      setEditTaskId(todos[index]._id);
    }
    console.log("Current editTask state:", editTaskId);
  };
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/todos")
      .then((response) => {
        console.log("Fetched todos:", response.data);
        setTodos(response.data);
      })
      .catch((error) => {
        console.error("Error fetching todos:", error);
      });
  }, []);
  const editTodo = (index) => {
    axios
      .put(`http://localhost:3000/api/todos/${todos[index]._id}`, {
        task: "Updated Task",
      })
      .then((response) => {
        console.log("Todo updated:", response.data);
        setTodos((prevTodos) =>
          prevTodos.map((todo, i) =>
            i === index ? { ...todo, task: "Updated Task" } : todo,
          ),
        );
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });
  };
  const toggleTodo = (index) => {
    axios
      .put(`http://localhost:3000/api/todos/${todos[index]._id}`, {
        completed: !todos[index].completed,
      })
      .then((response) => {
        console.log("Todo updated:", response.data);
        setTodos((prevTodos) =>
          prevTodos.map((todo, i) =>
            i === index ? { ...todo, completed: !todo.completed } : todo,
          ),
        );
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });
  };
  const deleteTodo = (index) => {
    console.log("Deleting todo:", todos[index]);
    const previousTodos = [...todos];
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
    const res = axios
      .delete(`http://localhost:3000/api/todos/${todos[index]._id}`)
      .then((response) => {
        console.log("Todo deleted:", response.data);
      })
      .catch((error) => {
        setTodos(previousTodos);
        console.error("Error deleting todo:", error);
      });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Task submitted:", task);
    const previousTodos = [...todos];
    setTodos((prevTodos) => [...prevTodos, { task, completed: false }]);

    axios
      .post("http://localhost:3000/api/todos", { task })
      .then((response) => {
        console.log("Task added:", response.data);
        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo.task === task ? { ...todo, _id: response.data._id } : todo,
          ),
        );

        setTask("");
      })
      .catch((error) => {
        setTodos(previousTodos);
        console.error("Error adding task:", error);
      });
  };
  return (
    <>
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-16">
        <div className="px-4 py-2">
          <h1 className="text-gray-800 font-bold text-2xl uppercase">
            To-Do List
          </h1>
        </div>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm mx-auto px-4 py-2"
        >
          <div className="flex items-center border-b-2 border-teal-500 py-2">
            <input
              className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
              type="text"
              placeholder="Add a task"
              name="task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button
              className=" bg-teal-500 hover:bg-teal-700 border-teal-500 hover:border-teal-700 text-sm border-4 text-white py-1 px-2 rounded"
              type="submit"
            >
              Add
            </button>
          </div>
        </form>
        {showEditForm && (
          <Editform
            editForm={editTaskId}
            setEditForm={setEditTaskId}
            setTodos={setTodos}
            todos={todos}
          />
        )}
        <ul className="divide-y divide-gray-200 px-4">
          {todos.map((todo, index) => {
            return (
              <li
                key={index}
                className="py-4 flex items-center justify-between"
              >
                <div className="flex items-center">
                  <input
                    id={`todo${index}`}
                    checked={todo.completed}
                    onChange={(e) => toggleTodo(index)}
                    name={`todo${index}`}
                    type="checkbox"
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                  />
                  <label className="ml-3 block text-gray-900">
                    <span className="text-lg font-medium">{todo.task}</span>
                  </label>
                </div>
                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => toggleEditForm(index)}
                    className="ml-4 bg-blue-500 hover:bg-blue-700 text-white py-1 px-2 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(index)}
                    className=" bg-red-500 hover:bg-red-700 text-white py-1 px-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Home;
