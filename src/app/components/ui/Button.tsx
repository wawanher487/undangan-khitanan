"use client";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  open?: boolean;
};

export function Button({ children, className, onClick, open }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`btn-primary ${open ? "open" : ""} ${className ?? ""}`}
    >
      <span>{children}</span>
    </button>
  );
}
