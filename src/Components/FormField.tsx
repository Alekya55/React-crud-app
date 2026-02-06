interface Props {
  field: any;
  value: string;
  error: string;
  onChange: (name: string, value: string) => void;
}

export default function FormField({ field, value, error, onChange }: Props) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label>{field.label}</label>
      <input
        type={field.type}
        value={value || ""}
        onChange={(e) => onChange(field.name, e.target.value)}
        style={{ display: "block", width: "100%", padding: "6px" }}
      />
      {error && <small style={{ color: "red" }}>{error}</small>}
    </div>
  );
}
