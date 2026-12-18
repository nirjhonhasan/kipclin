import { StaggerItem } from "@/components/stagger"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Props = {
  id: string
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
  autoComplete?: string
  placeholder?: string
}

// One form row: a label, an input box, and the error message under it.
// It is a StaggerItem, so the rows appear one after another.
export function FormField({ id, label, type = "text", value, onChange, error, autoComplete, placeholder }: Props) {
  return (
    <StaggerItem className="flex flex-col gap-2">
      <Label htmlFor={id} className="text-base">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        className="h-11"
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </StaggerItem>
  )
}
