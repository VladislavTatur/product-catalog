import { type ReactNode, useMemo } from 'react';

import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export type SelectOption = {
  value: string;
  label: ReactNode;
};

type Props = {
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
};

const EMPTY_VALUE = '__default__';

export const RadixSelect = ({ value, onValueChange, options, className }: Props) => {
  const hasEmptyOption = useMemo(() => options.some((o) => o.value === ''), [options]);

  const normalizedOptions = useMemo(() => {
    if (!hasEmptyOption) return options;
    return options.map((o) => (o.value === '' ? { ...o, value: EMPTY_VALUE } : o));
  }, [options, hasEmptyOption]);

  const normalizedValue = hasEmptyOption && value === '' ? EMPTY_VALUE : value;

  const handleValueChange = (v: string) => {
    if (hasEmptyOption && v === EMPTY_VALUE) {
      onValueChange('');
      return;
    }
    onValueChange(v);
  };

  return (
    <Select.Root value={normalizedValue} onValueChange={handleValueChange}>
      <Select.Trigger
        className={
          'inline-flex h-10 min-w-[180px] items-center justify-between gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-zinc-700 ' +
          (className ?? '')
        }
      >
        <Select.Value />
        <Select.Icon className="text-zinc-600 dark:text-zinc-300">
          <ChevronDown size={16} />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          className="z-50 max-h-[260px] min-w-[220px] overflow-hidden rounded-md border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
        >
          <Select.Viewport className="p-1">
            {normalizedOptions.map((opt) => (
              <Select.Item
                key={String(opt.value)}
                value={String(opt.value)}
                className="relative flex cursor-pointer select-none items-center rounded px-8 py-2 text-sm outline-none dark: dark:text-zinc-300 data-[highlighted]:bg-zinc-100 dark:data-[highlighted]:bg-zinc-800"
              >
                <Select.ItemIndicator className="absolute left-2 inline-flex items-center justify-center">
                  <Check size={16} />
                </Select.ItemIndicator>
                <Select.ItemText>{opt.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};
