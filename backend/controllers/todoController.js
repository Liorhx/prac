import express from "express";
import Todo from "../models/Todo.js";

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const createTodo = async (req, res) => {
  console.log("Received task:", req.body.task);
  if (!req.body.task) {
    return res.status(400).json({ message: "task is required" });
  }
  try {
    const newTodo = new Todo({
      task: req.body.task,
    });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateTodo = async (req, res) => {
  console.log("Updating todo with ID:", req.params.id);
  console.log("Received task:", req.body.task);
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteTodo = async (req, res) => {
  console.log("Deleting todo with ID:", req.params.id);
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
