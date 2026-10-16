import { useId } from 'react';
import type { ChangeEvent } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /**
   * Stable identifier for *this control*. It must be unique among the controls
   * rendered at the same time and must never be derived from an array index.
   *
   * Writing to `data-control` lets tests and debugging tools address one
   * control directly, which is how we prove that independent controls do not
   * share state.
   */
  controlId: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  /** Visible label text. Also used as the accessible name. */
  label: string;
  /** Hide the visible label but keep it for screen readers. */
  hideLabel?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * One independent, controlled dropdown.
 *
 * This is the platform's single select primitive. It exists because a
 * duplicated control value was previously kept in several places at once:
 * two controls then wrote to the same state slot and appeared to move
 * together. Here the value is *only* the `value` prop, and each instance owns
 * its own DOM id, so two Selects can never share a binding.
 */
export function Select({
  controlId,
  value,
  options,
  onChange,
  label,
  hideLabel = false,
  disabled = false,
  className = '',
}: SelectProps) {
  // useId gives every mounted instance a distinct id even when the caller
  // renders the same controlId twice by mistake.
  const instanceId = useId();
  const selectId = `${controlId}-${instanceId}`;

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <span className="inline-flex flex-col gap-1">
      <label
        htmlFor={selectId}
        className={
          hideLabel
            ? 'sr-only'
            : 'text-xs font-semibold uppercase tracking-wider text-ink-muted'
        }
      >
        {label}
      </label>
      <select
        id={selectId}
        data-control={controlId}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={`rounded-xl border border-ink/12 bg-white px-3 py-2.5 text-sm text-ink focus:border-saffron focus:outline-none disabled:opacity-50 ${className}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </span>
  );
}
