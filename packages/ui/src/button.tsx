"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  onclick?:() => void;
}

export const Button = ({ children, className, onclick }: ButtonProps) => {
  return (
    <button onClick={onclick}
      className={className}
    >
      {children}
    </button>
  );
};
