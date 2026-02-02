import { Skeleton as HeroUISkeleton } from "heroui-native";

interface SkeletonProps {
  width?: number | string;
  height?: number;
  className?: string;
  isLoading?: boolean;
  children?: React.ReactNode;
}

export function Skeleton({
  width = "100%",
  height = 20,
  className = "",
  isLoading = true,
  children,
}: SkeletonProps) {
  const widthClass = typeof width === "string" ? width : undefined;
  const widthStyle = typeof width === "number" ? { width } : undefined;

  return (
    <HeroUISkeleton
      isLoading={isLoading}
      variant="shimmer"
      className={`rounded ${widthClass === "100%" ? "w-full" : ""} ${className}`}
      style={{ height, ...widthStyle }}
    >
      {children}
    </HeroUISkeleton>
  );
}

// Re-export for direct usage
export { HeroUISkeleton };
