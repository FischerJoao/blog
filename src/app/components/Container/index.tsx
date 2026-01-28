interface ContainerProps {
  children: React.ReactNode;
}

export function Container({ children }: ContainerProps) {
  return (
    <div className="min-h-screen bg-stone-200 text-stone-900 dark:bg-stone-900 dark:text-stone-100">
      <div className="max-w-3xl mx-auto px-8">{children}</div>
    </div>
  );
}
