interface ExpenseErrorStateProps {
  error: string;
}

export default function ExpenseErrorState({
  error,
}: Readonly<ExpenseErrorStateProps>) {
  return (
    <div
      className="p-4 mb-4 text-sm text-red-200 bg-red-700 rounded-md"
      role="alert"
    >
      {error}
    </div>
  );
}
