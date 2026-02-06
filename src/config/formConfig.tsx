export const userFormFields = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    pattern: /^[A-Za-z]+$/,
    errorMsg: "Only letters allowed",
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    pattern: /^[A-Za-z]+$/,
    errorMsg: "Only letters allowed",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    pattern: /^[0-9]{10}$/,
    errorMsg: "Enter valid 10-digit phone",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMsg: "Enter valid email",
  },
];
