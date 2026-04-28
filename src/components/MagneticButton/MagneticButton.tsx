import { forwardRef, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import { useMagnetic } from "../../lib/useMagnetic";
import s from "./MagneticButton.module.css";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "ghost" | "solid";
  size?: "md" | "lg";
  as?: "button";
  children: ReactNode;
}

const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { tone = "ghost", size = "md", className, children, ...rest },
  _ref,
) {
  const innerRef = useRef<HTMLButtonElement>(null);
  useMagnetic(innerRef, { radius: 60, max: 8 });
  return (
    <button
      ref={innerRef}
      className={clsx(s.btn, className)}
      data-tone={tone}
      data-size={size}
      data-cursor="approach"
      {...rest}
    >
      {children}
    </button>
  );
});

export default MagneticButton;
