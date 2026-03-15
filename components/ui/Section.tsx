import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
}

const Section = ({
    className,
    container = true,
    children,
    ...props
}: SectionProps) => {
    return (
        <section
            className={cn("py-20 md:py-32", className)}
            {...props}
        >
            <div
                className={cn(
                    container && "max-w-7xl mx-auto px-6 md:px-12",
                )}
            >
                {children}
            </div>
        </section>
    );
};

export { Section };
