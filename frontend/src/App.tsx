import { useState, useEffect } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { VStack } from "@astryxdesign/core/VStack";
import ThemeToggle, { type ColorMode } from "./components/ThemeToggle";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Header from "./components/Header";
import AuthModal from "./components/AuthModal";
import { API_ENDPOINTS } from "./config/api";

interface AppProps {
  onThemeModeChange: (mode: ColorMode) => void;
}

interface Todo {
  text: string;
  completed: boolean;
}

function App({ onThemeModeChange }: AppProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoadingTodos, setIsLoadingTodos] = useState<boolean>(true);
  const [todoValue, setTodoValue] = useState<string>("");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingIndex, setEditingIndex] = useState<number>(-1);
  const [userName, setUserName] = useState<string>(() => {
    const saved = localStorage.getItem("userName");
    return saved || "";
  });
  const [userFullName, setUserFullName] = useState<string>(() => {
    const saved = localStorage.getItem("userFullName");
    return saved || "";
  });
  const [showModal, setShowModal] = useState<boolean>(() => {
    const saved = localStorage.getItem("authToken");
    return !saved;
  });
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    const saved = localStorage.getItem("authToken");
    return !!saved; // Show welcome animation if authenticated
  });

  function persistData(newList: Todo[]): void {
    localStorage.setItem("todos", JSON.stringify({ todos: newList }));
  }

  // Fetch todos from backend
  async function fetchTodos(): Promise<void> {
    if (!userName) return; // Don't fetch if no username

    try {
      const response = await fetch(API_ENDPOINTS.todos(userName), {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        if (data.todos && Array.isArray(data.todos) && data.todos.length > 0) {
          setTodos(data.todos);
          persistData(data.todos);
        } else {
          // Backend returned empty, check localStorage first
          const localTodos = localStorage.getItem("todos");
          if (localTodos) {
            const todosArray = JSON.parse(localTodos).todos;
            setTodos(todosArray);
            // Sync local todos to backend with new username
            updateTodosOnBackend(todosArray);
          } else {
            // No local todos either, add default todos
            const defaultTodos: Todo[] = [
              { text: "Welcome to csdiv's todos list app", completed: false },
              { text: "Start making your day productive", completed: false },
            ];
            setTodos(defaultTodos);
            persistData(defaultTodos);
            updateTodosOnBackend(defaultTodos);
          }
        }
      } else {
        // Backend failed, fallback to localStorage
        loadLocalTodos();
      }
    } catch (error) {
      console.error("Error fetching todos:", error);
      loadLocalTodos();
    }
  }

  function loadLocalTodos(): void {
    const localTodos = localStorage.getItem("todos");
    if (localTodos) {
      const todosArray = JSON.parse(localTodos).todos;
      setTodos(todosArray);
    } else {
      const defaultTodos: Todo[] = [
        { text: "Welcome to csdiv's todos list app", completed: false },
        { text: "Start making your day productive", completed: false },
      ];
      setTodos(defaultTodos);
      persistData(defaultTodos);
    }
  }

  // Update all todos on backend
  async function updateTodosOnBackend(newList: Todo[]): Promise<void> {
    if (!userName) return; // Don't update if no username

    try {
      await fetch(API_ENDPOINTS.todos(userName), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ todos: newList }),
      });
    } catch (error) {
      console.error("Error updating todos:", error);
    }
  }

  useEffect(() => {
    const loadTodos = async () => {
      setIsLoadingTodos(true);
      try {
        if (userName) {
          // Only fetch todos if username exists
          await fetchTodos();
        } else {
          // Load from localStorage if no username yet
          loadLocalTodos();
        }

        // Handle daily reset after todos are loaded
        const today = new Date().toDateString();
        const lastOpen = localStorage.getItem("lastOpenDate");

        if (lastOpen && lastOpen !== today) {
          setTodos((prevTodos) => {
            if (prevTodos.length > 0) {
              const updatedTodos = prevTodos.map((todo) => ({
                ...todo,
                completed: false,
              }));
              persistData(updatedTodos);
              if (userName) {
                updateTodosOnBackend(updatedTodos);
              }
              return updatedTodos;
            }
            return prevTodos;
          });
        }

        localStorage.setItem("lastOpenDate", today);
      } finally {
        setIsLoadingTodos(false);
      }
    };

    loadTodos();
  }, [userName]); // Re-run when userName changes

  async function handleAddTodos(newTodo: string): Promise<void> {
    if (newTodo !== "") {
      if (isEditing && editingIndex !== -1) {
        // Update existing todo - optimistic update
        const newTodoList = [...todos];
        newTodoList[editingIndex] = {
          ...newTodoList[editingIndex],
          text: newTodo,
        };
        persistData(newTodoList);
        setTodos(newTodoList);
        setIsEditing(false);
        setEditingIndex(-1);

        // Sync with backend asynchronously (non-blocking)
        if (userName) {
          updateTodosOnBackend(newTodoList);
        }
      } else {
        // Add new todo - optimistic update
        const newTodoItem: Todo = { text: newTodo, completed: false };
        const newTodoList: Todo[] = [...todos, newTodoItem];

        // Update locally first (instant UI response)
        persistData(newTodoList);
        setTodos(newTodoList);
        setIsEditing(false);

        // Sync with backend asynchronously (non-blocking)
        if (userName) {
          fetch(API_ENDPOINTS.addTodo(userName), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(newTodoItem),
          })
            .then((response) => {
              if (response.ok) {
                return response.json();
              }
              throw new Error("Failed to sync with backend");
            })
            .then((data) => {
              // Optionally update with backend response if it differs
              if (
                data.todos &&
                JSON.stringify(data.todos) !== JSON.stringify(newTodoList)
              ) {
                setTodos(data.todos);
                persistData(data.todos);
              }
            })
            .catch((error) => {
              console.error("Error syncing todo with backend:", error);
              // Local update already done, so user isn't affected
            });
        }
      }
    }
  }

  async function handleToggleComplete(index: number): Promise<void> {
    // Optimistic update - toggle locally first
    const newTodoList = [...todos];
    newTodoList[index].completed = !newTodoList[index].completed;
    persistData(newTodoList);
    setTodos(newTodoList);

    // Sync with backend asynchronously (non-blocking)
    if (userName) {
      fetch(API_ENDPOINTS.toggleTodo(userName, index), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      }).catch((error) => {
        console.error("Error syncing toggle with backend:", error);
        // Local update already done, so user isn't affected
      });
    }
  }

  async function handleDeleteTodos(index: number): Promise<void> {
    // Optimistic update - delete locally first
    const newTodoList = todos.filter((_todo, todoIndex) => {
      return todoIndex !== index;
    });
    persistData(newTodoList);
    setTodos(newTodoList);

    // Sync with backend asynchronously (non-blocking)
    if (userName) {
      fetch(API_ENDPOINTS.deleteTodo(userName, index), {
        method: "DELETE",
        credentials: "include",
      }).catch((error) => {
        console.error("Error syncing deletion with backend:", error);
        // Local update already done, so user isn't affected
      });
    }
  }

  function handleReorderTodos(fromIndex: number, toIndex: number): void {
    if (fromIndex === toIndex) return;

    const reorderedTodos = [...todos];
    const [movedTodo] = reorderedTodos.splice(fromIndex, 1);
    reorderedTodos.splice(toIndex, 0, movedTodo);

    persistData(reorderedTodos);
    setTodos(reorderedTodos);

    if (isEditing) {
      setIsEditing(false);
      setEditingIndex(-1);
      setTodoValue("");
    }

    if (userName) {
      updateTodosOnBackend(reorderedTodos);
    }
  }

  function handleEditTodos(index: number): void {
    const valueToBeEdited = todos[index].text;
    setTodoValue(valueToBeEdited);
    setIsEditing(true);
    setEditingIndex(index);
  }

  function handleAuthSuccess(
    userName: string,
    name: string,
    token: string,
  ): void {
    setUserName(userName);
    setUserFullName(name);
    localStorage.setItem("userName", userName);
    localStorage.setItem("userFullName", name);
    localStorage.setItem("authToken", token);
    setShowModal(false);
    setShowWelcome(true);

    // Fetch todos after authentication with the username directly
    const fetchUserTodos = async () => {
      setIsLoadingTodos(true);
      try {
        const response = await fetch(API_ENDPOINTS.todos(userName), {
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          if (
            data.todos &&
            Array.isArray(data.todos) &&
            data.todos.length > 0
          ) {
            setTodos(data.todos);
            persistData(data.todos);
          }
        }
      } catch (error) {
        console.error("Error fetching todos:", error);
      } finally {
        setIsLoadingTodos(false);
      }
    };
    fetchUserTodos();
  }

  function handleLogout(): void {
    setUserName("");
    setUserFullName("");
    setTodos([]);
    localStorage.removeItem("userName");
    localStorage.removeItem("userFullName");
    localStorage.removeItem("authToken");
    localStorage.removeItem("todos");
    setShowModal(true);
    setShowWelcome(false);
  }

  return (
    <AppShell
      topNav={
        <TopNav
          heading={
            <TopNavHeading
              heading="ToDo"
              headingHref="/"
              logo={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M7 12.5 10.2 16 17.5 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            />
          }
          endContent={
            userName ? (
              <HStack className="topbar-account" gap={3}>
                <ThemeToggle onChange={onThemeModeChange} />
                <Text type="supporting">{userFullName || userName}</Text>
                <Button
                  label="Sign out"
                  size="sm"
                  onClick={handleLogout}
                />
              </HStack>
            ) : undefined
          }
        />
      }
      contentPadding={0}
      height="auto"
      variant="wash"
    >
      {showModal && (
        <AuthModal
          onAuthSuccess={handleAuthSuccess}
          onThemeModeChange={onThemeModeChange}
        />
      )}
      <VStack
        as="section"
        className="task-workspace"
        gap={6}
        width="100%"
        maxWidth={720}
      >
        <Header
          userName={userFullName || userName}
          showWelcome={showWelcome}
          completedCount={todos.filter((todo) => todo.completed).length}
          totalCount={todos.length}
        />
        <TodoInput
          todoValue={todoValue}
          setTodoValue={setTodoValue}
          handleAddTodos={handleAddTodos}
          isEditing={isEditing}
        />
        <TodoList
          handleDeleteTodos={handleDeleteTodos}
          handleEditTodos={handleEditTodos}
          handleToggleComplete={handleToggleComplete}
          handleReorderTodos={handleReorderTodos}
          todos={todos}
          loading={isLoadingTodos}
        />
      </VStack>
    </AppShell>
  );
}

export default App;
