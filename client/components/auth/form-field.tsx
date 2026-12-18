import { StaggerItem } from "@/components/stagger"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Props = {
  name: string // the key in the form data, for example "email"
  label: string
  type?: string
  error?: string
  autoComplete?: string
  placeholder?: string
  defaultValue?: string
  disabled?: boolean
  hint?: string // small grey help text under the box
}

// One form row: a label, an input box, and the error message under it.
// The input has a "name", so the form can read it with FormData.
export function FormField({ name, label, type = "text", error, autoComplete, placeholder, defaultValue, disabled, hint }: Props) {
  return (
    <StaggerItem className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-base">
        {label}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={defaultValue}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        className="h-11"
      />
      {hint && !error && <p className="text-sm text-muted-foreground">{hint}</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </StaggerItem>
  )
}
