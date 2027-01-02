import { Check } from 'lucide-react';
import styles from './ChoiceKeys.module.css';

/** Several answers at once: native checkboxes drawn as keys that stay down while chosen. */
export function ChoiceKeys<T extends string>({
  legend,
  hideLegend = false,
  name,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  hideLegend?: boolean;
  name: string;
  options: readonly { value: T; label: string }[];
  selected: readonly T[];
  onToggle: (value: T) => void;
}) {
  return (
    <fieldset className={styles.group}>
      <legend className={hideLegend ? 'sr-only' : undefined}>{legend}</legend>
      <div className={styles.keys}>
        {options.map((option) => (
          <label key={option.value} className={styles.key}>
            <input
              type="checkbox"
              name={name}
              checked={selected.includes(option.value)}
              onChange={() => onToggle(option.value)}
            />
            <Check size={16} strokeWidth={3} aria-hidden="true" />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
