import React from "react";
import { ListItem, ListItemText, Checkbox, IconButton, TextField } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { motion } from "framer-motion";
import { Dayjs } from "dayjs";

export interface TodoItemData {
  id: number;
  text: string;
  completed: boolean;
  date: Dayjs;
}

interface TodoItemProps {
  todo: TodoItemData;
  isEditing: boolean;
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

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  isEditing,
  editText,
  editDate,
  onEditStart,
  onEditCancel,
  onEditSave,
  setEditText,
  setEditDate,
  onToggle,
  onDelete,
}) => {
  const isToday = todo.date.isSame(new Date(), "day");
  const isOverdue = todo.date.isBefore(new Date(), "day") && !todo.completed;
  const isFuture = todo.date.isAfter(new Date(), "day");

  let bgColor = "background.paper";
  if (!todo.completed) {
    if (isOverdue) bgColor = "#ffebee";
    else if (isToday) bgColor = "#fffde7";
    else if (isFuture) bgColor = "#e8f5e9";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
      style={{ width: "100%" }}
    >
      <ListItem
        sx={{ mb: 1, borderRadius: 2, bgcolor: bgColor, boxShadow: 1, transition: "background 0.3s" }}
        secondaryAction={
          isEditing ? (
            <>
              <IconButton edge="end" onClick={() => onEditSave(todo.id)} aria-label="Сохранить">
                <SaveIcon />
              </IconButton>
              <IconButton edge="end" onClick={onEditCancel} aria-label="Отмена">
                <CloseIcon />
              </IconButton>
            </>
          ) : (
            <>
              <IconButton edge="end" onClick={() => onEditStart(todo)} aria-label="Редактировать">
                <EditIcon />
              </IconButton>
              <IconButton edge="end" onClick={() => onDelete(todo.id)} aria-label="Удалить">
                <DeleteIcon />
              </IconButton>
            </>
          )
        }
      >
        <Checkbox checked={todo.completed} onChange={() => onToggle(todo.id)} />
        {isEditing ? (
          <>
            <TextField
              value={editText}
              onChange={e => setEditText(e.target.value)}
              size="small"
              sx={{ mr: 2, minWidth: 120 }}
            />
            <DatePicker
              value={editDate}
              onChange={setEditDate}
              format="DD.MM.YYYY"
              slotProps={{ textField: { size: "small", sx: { maxWidth: 150 } } }}
            />
          </>
        ) : (
          <ListItemText
            primary={todo.text}
            secondary={todo.date.format("DD.MM.YYYY")}
            sx={{
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed
                ? "text.secondary"
                : isOverdue
                ? "error.main"
                : isToday
                ? "#fbc02d"
                : isFuture
                ? "#388e3c"
                : "text.primary",
            }}
          />
        )}
      </ListItem>
    </motion.div>
  );
};

export default TodoItem;
