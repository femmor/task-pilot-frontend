import type { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
}

const Card = ({ children, className }: CardProps) => {
    return (
        <div className={`card task-card flex justify-between items-center p-4 ${className}`}>
            {children}
        </div>
    )
}
export default Card
