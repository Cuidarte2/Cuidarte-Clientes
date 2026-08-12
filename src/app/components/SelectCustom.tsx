import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";


interface Props {
  value: string | undefined;
  options: Record<string, string>;
  titulo: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function SelectCustom({ value, titulo, onChange, options }: Props) {
  return (
    <FormControl fullWidth>
      <InputLabel>{titulo}</InputLabel>
      <Select
        value={value}
        label={titulo}
        onChange={(e) => onChange(e.target.value as string)}
      >
          {Object.values(options).map((opcion) => (
          <MenuItem key={opcion} value={opcion}>
            {opcion}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}