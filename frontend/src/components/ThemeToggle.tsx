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
      strokeWidth="1.8"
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
      strokeWidth="1.8"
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
      className="theme-toggle-pill"
      gap={1}
      paddingBlock={0.5}
      paddingInline={1.5}
      vAlign="center"
      width="fit-content"
    >
      <Icon
        icon={SunGlyph}
        size="xsm"
        color={mode === "light" ? "primary" : "secondary"}
      />
      <Switch
        label="Dark mode"
        value={mode === "dark"}
        onChange={(isDark) => onChange(isDark ? "dark" : "light")}
        size="sm"
        isLabelHidden
      />
      <Icon
        icon={MoonGlyph}
        size="xsm"
        color={mode === "dark" ? "primary" : "secondary"}
      />
    </HStack>
  );
}

export default ThemeToggle;
