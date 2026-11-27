import OptionButton from "@/components/quiz/OptionButton";
import { cn } from "@/lib/utils";

// The answer buttons for a multiple-choice question.
// options: [{ id, label }]; `layout`: "list" (one per row) | "grid" (two columns).
export default function AnswerOptions({
  options,
  answerId,
  pickedId,
  answered,
  onSelect,
  layout = "list",
}) {
  if (!options?.length) return null;

  function stateOf(option) {
    if (!answered) return "idle";
    if (option.id === answerId) return "correct";
    if (option.id === pickedId) return "wrong";
    return "dimmed";
  }

  return (
    <div
      className={cn(
        "grid gap-2",
        layout === "grid" ? "grid-cols-2" : "grid-cols-1",
      )}
    >
      {options.map((option, i) => (
        <OptionButton
          key={option.id}
          state={stateOf(option)}
          shortcut={i + 1}
          disabled={answered}
          onClick={() => onSelect(option.id)}
        >
          {option.label}
        </OptionButton>
      ))}
    </div>
  );
}
