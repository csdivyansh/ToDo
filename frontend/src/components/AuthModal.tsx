import { useState, type FormEvent } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { VStack } from "@astryxdesign/core/VStack";
import ThemeToggle, { type ColorMode } from "./ThemeToggle";
import { API_ENDPOINTS } from "../config/api";

interface AuthModalProps {
  onAuthSuccess: (userName: string, name: string, token: string) => void;
  onThemeModeChange: (mode: ColorMode) => void;
}

type AuthMode = "login" | "signup";

function AuthModal({
  onAuthSuccess,
  onThemeModeChange,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [userName, setUserName] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  const checkUsernameAvailability = async (username: string) => {
    if (!username.trim() || username.length < 3) {
      setError("");
      setIsAvailable(null);
      return;
    }

    setIsChecking(true);
    setError("");

    try {
      const response = await fetch(
        API_ENDPOINTS.checkUsername(username.trim()),
        { credentials: "include" },
      );
      const data = await response.json();

      if (data.available) {
        setIsAvailable(true);
        setError("");
      } else {
        setIsAvailable(false);
        setError(data.message || "Username is already taken");
      }
    } catch (err) {
      console.error("Error checking username:", err);
      setError("Unable to check username availability");
      setIsAvailable(null);
    } finally {
      setIsChecking(false);
    }
  };

  const handleUserNameChange = (newUserName: string) => {
    setUserName(newUserName.slice(0, 20));

    if (newUserName.length < 3) {
      setError("");
      setIsAvailable(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedUserName = userName.trim();
    const trimmedName = name.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUserName) {
      setError("Username is required");
      return;
    }

    if (trimmedUserName.length < 3 || trimmedUserName.length > 20) {
      setError("Username must be between 3 and 20 characters");
      return;
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(trimmedUserName)) {
      setError(
        "Username can only contain letters, numbers, underscore, and hyphen",
      );
      return;
    }

    if (mode === "signup") {
      if (!trimmedName) {
        setError("Name is required");
        return;
      }

      if (trimmedName.length < 2 || trimmedName.length > 50) {
        setError("Name must be between 2 and 50 characters");
        return;
      }

      if (isAvailable === false) {
        setError("This username is already taken");
        return;
      }
    }

    if (!trimmedPassword) {
      setError("Password is required");
      return;
    }

    if (trimmedPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      const endpoint =
        mode === "signup" ? API_ENDPOINTS.signup() : API_ENDPOINTS.login();
      const body =
        mode === "signup"
          ? {
              userName: trimmedUserName,
              name: trimmedName,
              password: trimmedPassword,
            }
          : { userName: trimmedUserName, password: trimmedPassword };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });
      const data = await response.json();

      if (data.success) {
        onAuthSuccess(
          data.data.user.userName,
          data.data.user.name,
          data.data.token,
        );
      } else {
        setError(
          data.message || `${mode === "signup" ? "Signup" : "Login"} failed`,
        );
      }
    } catch (err) {
      console.error(`${mode} error:`, err);
      setError(
        `An error occurred during ${mode === "signup" ? "signup" : "login"}`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setError("");
    setIsAvailable(null);
    setUserName("");
    setName("");
    setPassword("");
  };

  const isAvailabilityError = mode === "signup" && isAvailable === false;

  return (
    <Dialog
      isOpen
      onOpenChange={() => undefined}
      purpose="required"
      maxHeight="90dvh"
      padding={6}
    >
      <VStack as="section" className="auth-content" gap={4}>
        <DialogHeader
          title={mode === "signup" ? "Create your account" : "Welcome back"}
          subtitle={
            <Text as="p" color="secondary">
              {mode === "signup"
                ? "Save your tasks and pick up where you left off."
                : "Sign in to get back to your tasks."}
            </Text>
          }
          hasDivider={false}
        />

        <ThemeToggle onChange={onThemeModeChange} />

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === "signup" ? (
            <HStack
              as="section"
              className="username-check-field"
              gap={2}
              align="end"
              onBlur={(event) => {
                const nextTarget = event.relatedTarget;
                if (
                  nextTarget instanceof Node &&
                  event.currentTarget.contains(nextTarget)
                ) {
                  return;
                }

                if (
                  !isChecking &&
                  isAvailable === null &&
                  userName.trim().length >= 3
                ) {
                  void checkUsernameAvailability(userName.trim());
                }
              }}
            >
              <TextInput
                label="Username"
                htmlName="username"
                value={userName}
                onChange={handleUserNameChange}
                hasAutoFocus
                isDisabled={isLoading}
                isLoading={isChecking}
                autoComplete="username"
                status={
                  isAvailable === true
                    ? { type: "success", message: "Username is available." }
                    : isAvailabilityError
                      ? { type: "error", message: error }
                      : undefined
                }
                statusVariant="tooltip"
              />
              <Button
                label="Check availability"
                type="button"
                size="sm"
                isDisabled={
                  isLoading || isChecking || userName.trim().length < 3
                }
                onClick={() => void checkUsernameAvailability(userName.trim())}
              />
            </HStack>
          ) : (
            <TextInput
              label="Username"
              htmlName="username"
              value={userName}
              onChange={handleUserNameChange}
              hasAutoFocus
              isDisabled={isLoading}
              autoComplete="username"
            />
          )}

          {mode === "signup" && (
            <TextInput
              label="Full name"
              value={name}
              onChange={(value) => setName(value.slice(0, 50))}
              isDisabled={isLoading}
              autoComplete="name"
            />
          )}

          <TextInput
            label="Password"
            type="password"
            htmlName="password"
            value={password}
            onChange={setPassword}
            isDisabled={isLoading}
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
          />

          {error && !isAvailabilityError && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {mode === "signup" && (
            <Text as="p" type="supporting" color="secondary">
              Usernames use 3–20 letters, numbers, underscores, or hyphens.
              Passwords need at least 6 characters.
            </Text>
          )}

          <Button
            variant="primary"
            type="submit"
            isLoading={isLoading}
            isDisabled={
              !userName.trim() ||
              userName.trim().length < 3 ||
              !password.trim() ||
              password.trim().length < 6 ||
              (mode === "signup" && !name.trim()) ||
              (mode === "signup" && (isChecking || isAvailable === false))
            }
            label={
              isLoading
                ? mode === "signup"
                  ? "Creating account..."
                  : "Signing in..."
                : mode === "signup"
                  ? "Create account"
                  : "Sign in"
            }
          />
        </form>

        <Text as="p" color="secondary">
          {mode === "signup" ? "Already have an account?" : "New here?"}{" "}
          <Button
            label={mode === "signup" ? "Sign in" : "Create an account"}
            variant="ghost"
            size="sm"
            isDisabled={isLoading}
            onClick={switchMode}
          />
        </Text>
      </VStack>
    </Dialog>
  );
}

export default AuthModal;
