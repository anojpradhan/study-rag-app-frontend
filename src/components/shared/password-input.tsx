import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";

type PasswordInputProps = {
  id: string;
  placeholder?: string;
  autoComplete?: string;
  "aria-invalid"?: boolean;
  className?: string;
  disabled?: boolean;
  [key: string]: unknown;
};

export function PasswordInput({
  id,
  placeholder = "Enter your password",
  autoComplete,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`h-11 pr-11 ${className ?? ""}`}
        {...props}
      />

      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="
          absolute right-3 top-1/2 -translate-y-1/2
          text-muted-foreground
          hover:text-foreground
        "
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
