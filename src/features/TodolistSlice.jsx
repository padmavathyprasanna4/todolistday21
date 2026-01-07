import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { id, text, completed }
};

const todolistSlice = createSlice({
  name: "todolist",
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => ({
        payload: {
          id: nanoid(),
          text: text.trim(),
          completed: false,
        },
      }),
    },

    deleteTodo: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
    },

    toggleComplete: (state, action) => {
      const id = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.completed = !todo.completed;
    },

    clearCompleted: (state) => {
      state.items = state.items.filter((t) => !t.completed);
    },
  },
});

export const { addTodo, deleteTodo, toggleComplete, clearCompleted } =
  todolistSlice.actions;

export default todolistSlice.reducer;
