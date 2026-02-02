import { Card as HeroUICard } from "heroui-native";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <HeroUICard className={`rounded-xl ${className}`}>
      <HeroUICard.Body>{children}</HeroUICard.Body>
    </HeroUICard>
  );
}

// Re-export HeroUI Card for direct usage
export { HeroUICard };
