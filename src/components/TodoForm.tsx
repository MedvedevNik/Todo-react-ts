import React from "react";
import { TextField, Button } from "@mui/material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import dayjs, { Dayjs } from "dayjs";

interface TodoFormProps {
  newTodo: string;
  setNewTodo: (v: string) => void;
  selectedDate: Dayjs | null;
  setSelectedDate: (d: Dayjs | null) => void;
  onAdd: () => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ newTodo, setNewTodo, selectedDate, setSelectedDate, onAdd }) => (
  <form
    onSubmit={e => {
      e.preventDefault();
      onAdd();
    }}
  >
    <TextField
      label="Новая задача"
      value={newTodo}
      onChange={e => setNewTodo(e.target.value)}
      fullWidth
      sx={{ mb: 2 }}
    />
    <DatePicker
      label="Выберите дату"
      value={selectedDate}
      onChange={setSelectedDate}
      format="DD.MM.YYYY"
      slotProps={{ textField: { fullWidth: true, sx: { mb: 2 } } }}
    />
    <Button variant="contained" type="submit" fullWidth>
      Добавить
    </Button>
  </form>
);

export default TodoForm;
