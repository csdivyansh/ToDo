import { useEffect, useState, type DragEvent } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import TodoCard from "./TodoCard";

interface Todo {
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  handleDeleteTodos: (index: number) => void;
  handleEditTodos: (index: number) => void;
  handleToggleComplete: (index: number) => void;
  handleReorderTodos: (fromIndex: number, toIndex: number) => void;
  loading?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export default function TodoList({
  todos,
  handleDeleteTodos,
  handleEditTodos,
  handleToggleComplete,
  handleReorderTodos,
  loading = false,
}: TodoListProps) {
  const [showFireworks, setShowFireworks] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [quote, setQuote] = useState<{ text: string; author: string } | null>(
    null,
  );

  useEffect(() => {
    const allCompleted =
      todos.length > 0 && todos.every((todo) => todo.completed);

    if (allCompleted && !showFireworks) {
      setShowFireworks(true);
      createFireworks();
      setTimeout(() => {
        setShowFireworks(false);
        setParticles([]);
      }, 3000);
    } else if (!allCompleted && showFireworks) {
      setShowFireworks(false);
      setParticles([]);
    }
  }, [todos]);

  useEffect(() => {
    if (todos.length === 0) {
      fetchQuote();
    }
  }, [todos.length]);

  const fetchQuote = async () => {
    try {
      const response = await fetch("https://api.quotable.io/random");
      const data = await response.json();
      setQuote({
        text: data.content,
        author: data.author,
      });
    } catch (error) {
      console.error("Failed to fetch quote:", error);
      setQuote({
        text: "The journey of a thousand miles begins with a single step.",
        author: "Lao Tzu",
      });
    }
  };

  const createFireworks = () => {
    const newParticles: Particle[] = [];

    for (let i = 0; i < 100; i++) {
      const angle = (Math.PI * 2 * i) / 100;
      const velocity = 2 + Math.random() * 3;
      newParticles.push({
        x: 50,
        y: 50,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 1,
      });
    }

    setParticles(newParticles);
    animateParticles();
  };

  const animateParticles = () => {
    let frame = 0;
    const maxFrames = 60;

    const animate = () => {
      if (frame >= maxFrames) return;

      setParticles((prevParticles) =>
        prevParticles.map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.1, // gravity
          life: p.life - 1 / maxFrames,
        })),
      );

      frame++;
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (event: DragEvent<HTMLLIElement>, index: number) => {
    event.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (event: DragEvent<HTMLLIElement>, index: number) => {
    event.preventDefault();

    if (draggedIndex === null) {
      setDragOverIndex(null);
      return;
    }

    if (draggedIndex !== index) {
      handleReorderTodos(draggedIndex, index);
    }

    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  if (loading) {
    return (
      <section className="loading-shell" aria-live="polite" aria-busy="true">
        <p className="loading-title">Loading your tasks...</p>
        <ul className="loading-skeleton" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <li className="skeleton-row" key={row}>
              <Skeleton width="var(--spacing-5)" height="var(--spacing-5)" radius="rounded" />
              <Skeleton
                width={row === 1 ? "30%" : "45%"}
                height="var(--spacing-1-5)"
                radius="rounded"
              />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="task-list-area" aria-label="Your tasks">
      {showFireworks && (
        <aside className="celebration" aria-live="polite">
          <ul className="celebration-particles" aria-hidden="true">
            {particles.map((particle, i) => (
              <li
                className="celebration-particle"
                key={i}
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  opacity: particle.life,
                }}
              />
            ))}
          </ul>
          <Heading
            level={2}
            type="display-2"
            className="celebration-message"
          >
            All done!
          </Heading>
        </aside>
      )}
      {todos.length === 0 ? (
        <VStack as="section" className="empty-state" gap={3} align="center">
          <Heading level={2}>A clear page.</Heading>
          <blockquote className="empty-quote">
            {quote ? (
              <>
                <Text as="p" color="secondary">
                  “{quote.text}”
                </Text>
                <cite>— {quote.author}</cite>
              </>
            ) : (
              <Text as="p" color="secondary">
                Your next task can start here.
              </Text>
            )}
          </blockquote>
        </VStack>
      ) : (
        <ul className="todo-list">
          {todos.map((todo, index) => (
            <TodoCard
              key={`${todo.text}-${index}`}
              index={index}
              todo={todo}
              isDragging={draggedIndex === index}
              isDragOver={dragOverIndex === index && draggedIndex !== index}
              onDragStart={() => handleDragStart(index)}
              onDragOver={(event) => handleDragOver(event, index)}
              onDrop={(event) => handleDrop(event, index)}
              onDragEnd={handleDragEnd}
              handleDeleteTodo={handleDeleteTodos}
              handleEditTodo={handleEditTodos}
              handleToggleComplete={handleToggleComplete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
