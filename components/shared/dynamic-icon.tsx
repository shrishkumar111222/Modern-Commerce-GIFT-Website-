import { createElement } from "react";
import type { LucideProps } from "lucide-react";
import { getIcon } from "@/lib/icon-map";

interface DynamicIconProps extends Omit<LucideProps, "ref"> {
  name: string;
}

// Resolves an icon by name from a static map. Uses createElement (rather than
// JSX) since the icon component reference is only known at render time.
export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  return createElement(getIcon(name), props);
}
