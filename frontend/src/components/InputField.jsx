export default function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
<<<<<<< HEAD
  required = false,
  error = ""
=======
  required = false
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
}) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={onChange}
      />
<<<<<<< HEAD

      {error && (
        <p>
          {error}
        </p>
      )}
=======
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
    </div>
  );
}