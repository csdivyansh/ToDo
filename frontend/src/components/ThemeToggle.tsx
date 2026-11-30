import { Switch } from "@astryxdesign/core/Switch";
import { useTheme } from "@astryxdesign/core/theme";

export type ColorMode = "light" | "dark";

interface ThemeToggleProps {
  onChange: (mode: ColorMode) => void;
}

function ThemeToggle({ onChange }: ThemeToggleProps) {
  const { mode } = useTheme();

  return (
    <Switch
      label="Dark mode"
      value={mode === "dark"}
      onChange={(isDark) => onChange(isDark ? "dark" : "light")}
    />
  );
}

export default ThemeToggle;
