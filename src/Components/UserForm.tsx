import { useState, useEffect } from "react";
import { userFormFields } from "../config/formConfig";
import FormField from "./FormField";
import { User } from "../types/user";

interface Props {
  selectedUser: User | null;
  onSave: (user: User) => void;
}

export default function UserForm({ selectedUser, onSave }: Props) {
  const [formData, setFormData] = useState<any>({});
  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
    else setFormData({});
  }, [selectedUser]);

  const validate = () => {
    let newErrors: any = {};
    userFormFields.forEach((field) => {
      const value = formData[field.name] || "";
      if (field.required && !value)
        newErrors[field.name] = "This field is required";
      else if (field.pattern && !field.pattern.test(value))
        newErrors[field.name] = field.errorMsg;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (validate()) {
      const { id, ...rest } = formData;
      onSave(selectedUser ? formData : rest);
      setFormData({});
      setErrors({});
    }
  };

  return (
    <div className="card">
      <h2>{selectedUser ? "Update User" : "Add User"}</h2>

      {userFormFields.map((field) => (
        <FormField
          key={field.name}
          field={field}
          value={formData[field.name] || ""}
          error={errors[field.name]}
          onChange={handleChange}
        />
      ))}

      <button className="primary-btn" onClick={handleSubmit}>
        {selectedUser ? "Update" : "Create"}
      </button>
    </div>
  );
}
