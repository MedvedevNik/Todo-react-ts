import React from "react";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Dayjs } from "dayjs";

interface TodoFilterProps {
  filterDate: Dayjs | null;
  setFilterDate: (d: Dayjs | null) => void;
}

const TodoFilter: React.FC<TodoFilterProps> = ({ filterDate, setFilterDate }) => (
  <DatePicker
    label="Показать задачи на дату"
    value={filterDate}
    onChange={setFilterDate}
	format="DD.MM.YYYY"
    slotProps={{ textField: { fullWidth: true, sx: { mt: 3, mb: 2 } } }}
  />
);

export default TodoFilter;
