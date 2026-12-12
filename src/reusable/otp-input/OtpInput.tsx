import {
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
  type ChangeEvent,
} from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type OtpInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  length?: number;
  id?: string;
  className?: string;
  inputClassName?: string;
  disabled?: boolean;
};

const OTP_ERROR_BORDER_CLASS =
  "border-2 border-[#F04444] ring-2 ring-[#F04444]/35 focus-visible:border-[#F04444] focus-visible:ring-[#F04444]/40";

const DIGIT_PATTERN = /^\d$/;

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function OtpInput<T extends FieldValues>({
  control,
  name,
  label,
  length = 4,
  id,
  className,
  inputClassName,
  disabled,
}: OtpInputProps<T>) {
  const inputId = id ?? String(name);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const digits = onlyDigits(String(field.value ?? ""))
          .slice(0, length)
          .padEnd(length, " ")
          .split("")
          .map((char) => (char === " " ? "" : char));

        const setDigits = (next: string[]) => {
          field.onChange(next.join("").slice(0, length));
        };

        const focusAt = (index: number) => {
          const el = refs.current[index];
          if (!el) return;
          el.focus();
          el.select();
        };

        const handleChange = (
          index: number,
          event: ChangeEvent<HTMLInputElement>,
        ) => {
          const raw = event.target.value;
          const cleaned = onlyDigits(raw);
          if (!cleaned) {
            const next = [...digits];
            next[index] = "";
            setDigits(next);
            return;
          }

          const chars = cleaned.slice(0, length - index).split("");
          const next = [...digits];
          chars.forEach((char, offset) => {
            next[index + offset] = char;
          });
          setDigits(next);

          const nextIndex = Math.min(index + chars.length, length - 1);
          focusAt(nextIndex);
        };

        const handleKeyDown = (
          index: number,
          event: KeyboardEvent<HTMLInputElement>,
        ) => {
          if (event.key === "Backspace") {
            event.preventDefault();
            const next = [...digits];
            if (next[index]) {
              next[index] = "";
              setDigits(next);
              return;
            }
            if (index > 0) {
              next[index - 1] = "";
              setDigits(next);
              focusAt(index - 1);
            }
            return;
          }

          if (event.key === "ArrowLeft" && index > 0) {
            event.preventDefault();
            focusAt(index - 1);
            return;
          }

          if (event.key === "ArrowRight" && index < length - 1) {
            event.preventDefault();
            focusAt(index + 1);
            return;
          }

          // Block non-digit keys (allow control/nav shortcuts)
          if (
            event.key.length === 1 &&
            !DIGIT_PATTERN.test(event.key) &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey
          ) {
            event.preventDefault();
          }
        };

        const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
          event.preventDefault();
          const pasted = onlyDigits(event.clipboardData.getData("text")).slice(
            0,
            length,
          );
          if (!pasted) return;

          const next = Array.from({ length }, (_, i) => pasted[i] ?? "");
          setDigits(next);
          focusAt(Math.min(pasted.length, length) - 1);
        };

        return (
          <div className={cn("flex flex-col gap-2", className)}>
            {label ? (
              <Label htmlFor={`${inputId}-0`} className="text-sm font-medium">
                {label}
              </Label>
            ) : null}

            <div
              role="group"
              aria-label={label ?? "One-time password"}
              className="flex items-center justify-center gap-2.5"
            >
              {digits.map((digit, index) => (
                <input
                  key={`${inputId}-${index}`}
                  ref={(el) => {
                    refs.current[index] = el;
                  }}
                  id={`${inputId}-${index}`}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  pattern="\d*"
                  maxLength={1}
                  value={digit}
                  disabled={disabled}
                  aria-invalid={fieldState.invalid || undefined}
                  aria-label={`Digit ${index + 1} of ${length}`}
                  onChange={(event) => handleChange(index, event)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={handlePaste}
                  onFocus={(event) => event.target.select()}
                  className={cn(
                    "size-12 rounded-lg border border-transparent bg-white text-center text-lg font-semibold text-slate-900 shadow-none outline-none transition-[box-shadow,border-color]",
                    "focus-visible:border-[#F97316] focus-visible:ring-2 focus-visible:ring-[#F97316]/40",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    inputClassName,
                    fieldState.invalid && OTP_ERROR_BORDER_CLASS,
                  )}
                />
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
