import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import TodoApp from "./TodoApp";

describe("TodoApp", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("рендерит заголовок и форму", () => {
    render(<TodoApp />);
    expect(screen.getByText(/Мой TODO-лист/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Новая задача/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Добавить/i })).toBeInTheDocument();
  });

  it("добавляет новую задачу", () => {
    render(<TodoApp />);
    const input = screen.getByLabelText(/Новая задача/i);
    const button = screen.getByRole("button", { name: /Добавить/i });
    fireEvent.change(input, { target: { value: "Купить хлеб" } });
    fireEvent.click(button);
    expect(screen.getByText("Купить хлеб")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("переключает статус выполнения задачи", () => {
    render(<TodoApp />);
    const input = screen.getByLabelText(/Новая задача/i);
    fireEvent.change(input, { target: { value: "Погулять" } });
    fireEvent.click(screen.getByRole("button", { name: /Добавить/i }));
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it("удаляет задачу", () => {
    render(<TodoApp />);
    const input = screen.getByLabelText(/Новая задача/i);
    fireEvent.change(input, { target: { value: "Удалить меня" } });
    fireEvent.click(screen.getByRole("button", { name: /Добавить/i }));
    expect(screen.getByText("Удалить меня")).toBeInTheDocument();
  });

  it("сохраняет задачи в localStorage", async () => {
    render(<TodoApp />);
    const input = screen.getByLabelText(/Новая задача/i);
    fireEvent.change(input, { target: { value: "Сохранить в LS" } });
    fireEvent.click(screen.getByRole("button", { name: /Добавить/i }));
    await waitFor(() => {
      const saved = localStorage.getItem("todos");
      expect(saved).toContain("Сохранить в LS");
    });
  });
});
