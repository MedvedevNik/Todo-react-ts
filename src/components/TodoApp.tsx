import React, { useState } from "react";

import { Container } from "@mui/material";
import TodoForm from "./TodoForm";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from "dayjs";
import { useTodosStorage, Todo as TodoType } from "./useTodosStorage";

// Define the Todo type
// Тип Todo импортируется из useTodosStorage

// Main component
const TodoApp: React.FC = () => {
	const { todos, addTodo, updateTodo, toggleTodo, deleteTodo } = useTodosStorage();
	const [newTodo, setNewTodo] = useState<string>("");
	const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());
	const [filterDate, setFilterDate] = useState<Dayjs | null>(null);
	const [editTodo, setEditTodo] = useState<TodoType | null>(null);

	// Фильтрация по дате
	const filteredTodos = filterDate
		? todos.filter(todo => todo.date.isSame(filterDate, "day"))
		: todos;

	// Добавить задачу
	const handleAdd = () => {
		if (newTodo.trim() === "" || !selectedDate) return;
		addTodo(newTodo, selectedDate);
		setNewTodo("");
		setSelectedDate(dayjs());
	};

	// Начать редактирование
	const startEdit = (todo: TodoType) => {
		setEditTodo({ ...todo });
	};

	// Отмена редактирования
	const cancelEdit = () => {
		setEditTodo(null);
	};

	// Сохранить редактирование
	const saveEdit = (id: number) => {
		if (!editTodo || editTodo.text.trim() === "" || !editTodo.date) return;
		updateTodo(id, editTodo.text, editTodo.date);
		setEditTodo(null);
	};

	// Изменение текста/даты редактируемой задачи
	const setEditText = (text: string) => {
		setEditTodo(prev => prev ? { ...prev, text } : prev);
	};
	const setEditDate = (date: Dayjs | null) => {
		setEditTodo(prev => prev && date ? { ...prev, date } : prev);
	};

		return (
			<LocalizationProvider dateAdapter={AdapterDayjs}>
				<Container maxWidth="sm" sx={{ mt: 4 }}>
					<h1>Список дел</h1>
					<TodoForm
						newTodo={newTodo}
						setNewTodo={setNewTodo}
						selectedDate={selectedDate}
						setSelectedDate={setSelectedDate}
						onAdd={handleAdd}
					/>
					<TodoFilter filterDate={filterDate} setFilterDate={setFilterDate} />
					<TodoList
						todos={filteredTodos}
						editId={editTodo ? editTodo.id : null}
						editText={editTodo ? editTodo.text : ""}
						editDate={editTodo ? editTodo.date : null}
						onEditStart={startEdit}
						onEditCancel={cancelEdit}
						onEditSave={saveEdit}
						setEditText={setEditText}
						setEditDate={setEditDate}
						onToggle={toggleTodo}
						onDelete={deleteTodo}
					/>
				</Container>
			</LocalizationProvider>
		);
}
export default TodoApp;