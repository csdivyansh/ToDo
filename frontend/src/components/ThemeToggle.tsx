import type { SVGProps } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { Icon } from "@astryxdesign/core/Icon";
import { Switch } from "@astryxdesign/core/Switch";
import { useTheme } from "@astryxdesign/core/theme";

export type ColorMode = "light" | "dark";

function SunGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      {...props}
    >
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function MoonGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
    </svg>
  );
}

interface ThemeToggleProps {
  onChange: (mode: ColorMode) => void;
}

function ThemeToggle({ onChange }: ThemeToggleProps) {
  const { mode } = useTheme();

  return (
    <HStack
      className={`theme-toggle-control theme-toggle-control--${mode}`}
      gap={0}
      vAlign="center"
    >
      <Switch
        label="Dark mode"
        value={mode === "dark"}
        onChange={(isDark) => onChange(isDark ? "dark" : "light")}
        size="sm"
        isLabelHidden
        width="fit-content"
      />
      <Icon
        className="theme-toggle-control-icon"
        color="primary"
        icon={mode === "dark" ? MoonGlyph : SunGlyph}
        size="xsm"
        style={{ width: "var(--spacing-2)", height: "var(--spacing-2)" }}
      />
    </HStack>
  );
}

export default ThemeToggle;
