import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";

interface TodoInputProps {
  todoValue: string;
  setTodoValue: (value: string) => void;
  handleAddTodos: (todo: string) => void;
  isEditing: boolean;
}

export default function TodoInput({
  handleAddTodos,
  todoValue,
  setTodoValue,
  isEditing,
}: TodoInputProps) {
  return (
    <form
      className="task-composer"
      onSubmit={(event) => {
        event.preventDefault();
        handleAddTodos(todoValue);
        setTodoValue("");
      }}
    >
      <TextInput
        label={isEditing ? "Edit task" : "Add a task"}
        isLabelHidden
        value={todoValue}
        onChange={setTodoValue}
        placeholder={isEditing ? "Update your task..." : "Add a task..."}
        autoComplete="off"
        containerClassName="task-composer-input"
      />
      <Button
        label={isEditing ? "Save task" : "Add task"}
        type="submit"
        variant="primary"
        icon={
          isEditing ? (
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m4 10 3.5 3.5L16 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 4v12M4 10h12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )
        }
      />
    </form>
  );
}
