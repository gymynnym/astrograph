import { useForm } from '@tanstack/react-form'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type StepFormProps = {
  steps: { id: string; label: string }[]
  onAdd: (label: string, source: string) => void
}

export function StepForm({ steps, onAdd }: StepFormProps) {
  const sources = steps.map(({ id, label }) => ({ value: id, label }))
  const form = useForm({
    defaultValues: { label: '', source: 'review' },
    onSubmit: ({ value, formApi }) => {
      onAdd(value.label.trim(), value.source)
      formApi.resetField('label')
    },
  })

  return (
    <aside className="self-start rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
      <h2 className="text-base font-semibold">단계 추가</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">기존 단계에 새 단계를 연결합니다.</p>
      <form
        className="mt-6 space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          void form.handleSubmit()
        }}
      >
        <form.Field
          name="label"
          validators={{
            onChange: ({ value }) => (value.trim() ? undefined : '단계 이름을 입력하세요.'),
          }}
        >
          {(field) => {
            const error = field.state.meta.errors[0]

            return (
              <div className="space-y-2">
                <Label htmlFor={field.name}>단계 이름</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'label-error' : undefined}
                  maxLength={40}
                  placeholder="예: 결과 알림"
                />
                {error && (
                  <p id="label-error" className="text-xs text-destructive">
                    {error}
                  </p>
                )}
              </div>
            )
          }}
        </form.Field>
        <form.Field name="source">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name}>연결할 이전 단계</Label>
              <Select
                items={sources}
                name={field.name}
                value={field.state.value}
                onValueChange={(value) => {
                  if (value !== null && value !== field.state.value) field.handleChange(value)
                }}
              >
                <SelectTrigger id={field.name} className="w-full" onBlur={field.handleBlur}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {sources.map(({ label, value }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          )}
        </form.Field>
        <Button type="submit" className="w-full">
          <Plus aria-hidden="true" /> 단계 추가
        </Button>
      </form>
    </aside>
  )
}
