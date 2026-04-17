import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}

export function SectionWrapper({ children, className, containerClassName, id }: SectionWrapperProps) {
  return (
    <section id={id} className={cn("w-full py-16 md:py-24", className)}>
      <div className={cn("container mx-auto px-4 md:px-6 max-w-[1440px]", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
