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
}

// One form row: a label, an input box, and the error message under it.
// The input has a "name", so the form can read it with FormData.
export function FormField({ name, label, type = "text", error, autoComplete, placeholder }: Props) {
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
        aria-invalid={error ? true : undefined}
        className="h-11"
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </StaggerItem>
  )
}
