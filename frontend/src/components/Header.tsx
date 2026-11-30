import { useState, useEffect } from "react";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";

interface HeaderProps {
  userName?: string;
  showWelcome?: boolean;
  completedCount: number;
  totalCount: number;
}

export default function Header({
  userName,
  showWelcome,
  completedCount,
  totalCount,
}: HeaderProps) {
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
    if (!showWelcome || !userName) {
      setShowGreeting(false);
      return;
    }

    setShowGreeting(true);

    const transitionTimer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 1800);

    return () => {
      clearTimeout(transitionTimer);
    };
  }, [showWelcome, userName]);

  return (
    <section className="page-heading" aria-labelledby="page-title">
      <header className="page-title-block">
        <Heading id="page-title" level={1} type="display-2">
          Today
        </Heading>
        <Text as="p" color="secondary">
          {showGreeting
            ? `Welcome back, ${userName?.trim().split(" ")[0]}.`
            : "Make a little progress."}
        </Text>
      </header>
      <Text as="p" color="secondary" className="task-summary" aria-live="polite">
        {totalCount === 0
          ? "No tasks yet"
          : `${completedCount} of ${totalCount} complete`}
      </Text>
    </section>
  );
}
