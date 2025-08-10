import React from "react";
import { List } from "@mui/material";
import { AnimatePresence } from "framer-motion";
import { TodoItemData } from "./TodoItem";
import TodoItem from "./TodoItem";
import { Dayjs } from "dayjs";

interface TodoListProps {
  todos: TodoItemData[];
  editId: number | null;
  editText: string;
  editDate: Dayjs | null;
  onEditStart: (todo: TodoItemData) => void;
  onEditCancel: () => void;
  onEditSave: (id: number) => void;
  setEditText: (v: string) => void;
  setEditDate: (d: Dayjs | null) => void;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  editId,
  editText,
  editDate,
  onEditStart,
  onEditCancel,
  onEditSave,
  setEditText,
  setEditDate,
  onToggle,
  onDelete,
}) => (
  <List>
    <AnimatePresence>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editId === todo.id}
          editText={editText}
          editDate={editDate}
          onEditStart={onEditStart}
          onEditCancel={onEditCancel}
          onEditSave={onEditSave}
          setEditText={setEditText}
          setEditDate={setEditDate}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </AnimatePresence>
  </List>
);

export default TodoList;
