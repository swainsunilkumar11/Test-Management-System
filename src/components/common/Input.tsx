import React from "react";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = React.forwardRef<
  HTMLInputElement,
  InputProps
>(({ label, error, ...props }, ref) => {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        ref={ref}
        {...props}
      />

      {error && (
        <span className="error">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;