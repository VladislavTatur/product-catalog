import { RadixSelect } from '../ui/select.tsx';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const ProductSort = ({ value, onChange }: Props) => {
  const typesSorting = [
    { value: 'price_asc', label: 'Price up' },
    { value: 'price_desc', label: 'Price down' },
    { value: 'title_A-Z', label: 'Title A-Z' },
    { value: 'title_Z-A', label: 'Title Z-A' },
  ];

  const options = [{ value: '', label: 'Default' }, ...typesSorting];

  return <RadixSelect value={value} onValueChange={onChange} options={options} />;
};
