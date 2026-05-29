"use client";

export function ConfirmSubmitButton({
  children,
  className,
  message,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  message: string;
}>) {
  return (
    <button
      className={className}
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
        }
      }}
      type="submit"
    >
      {children}
    </button>
  );
}
