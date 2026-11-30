import type { DragEvent } from "react";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Text } from "@astryxdesign/core/Text";

interface Todo {
  text: string;
  completed: boolean;
}

interface TodoCardProps {
  todo: Todo;
  index: number;
  isDragging?: boolean;
  isDragOver?: boolean;
  onDragStart?: () => void;
  onDragOver?: (event: DragEvent<HTMLLIElement>) => void;
  onDrop?: (event: DragEvent<HTMLLIElement>) => void;
  onDragEnd?: () => void;
  handleDeleteTodo: (index: number) => void;
  handleEditTodo: (index: number) => void;
  handleToggleComplete: (index: number) => void;
}

export default function TodoCard({
  todo,
  index,
  isDragging = false,
  isDragOver = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  handleDeleteTodo,
  handleEditTodo,
  handleToggleComplete,
}: TodoCardProps) {
  return (
    <li
      className={`todoItem${isDragging ? " dragging" : ""}${isDragOver ? " drag-over" : ""}`}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <CheckboxInput
        label={
          todo.completed
            ? `Mark ${todo.text} as incomplete`
            : `Mark ${todo.text} as complete`
        }
        isLabelHidden
        value={todo.completed}
        onChange={() => handleToggleComplete(index)}
        size="sm"
      />
      <Text
        as="p"
        color={todo.completed ? "secondary" : "primary"}
        hasStrikethrough={todo.completed}
        wordBreak="break-word"
      >
        {todo.text}
      </Text>
      <nav className="actionsContainer" aria-label={`Actions for ${todo.text}`}>
        <IconButton
          label={`Edit ${todo.text}`}
          variant="ghost"
          size="sm"
          onClick={() => handleEditTodo(index)}
          icon={
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m12.8 4.2 3 3M4 16l3.4-.7L16 6.7a1.4 1.4 0 0 0-2-2l-8.6 8.6L4 16Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
        <IconButton
          label={`Delete ${todo.text}`}
          variant="destructive"
          size="sm"
          onClick={() => handleDeleteTodo(index)}
          icon={
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M5.5 6.5h9l-.6 9h-7.8l-.6-9ZM8 6.5V4.8h4v1.7M4.5 6.5h11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
      </nav>
    </li>
  );
}
