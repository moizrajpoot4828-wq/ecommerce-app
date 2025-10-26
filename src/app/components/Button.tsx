import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
    >
      {children}
    </button>
  );
}
