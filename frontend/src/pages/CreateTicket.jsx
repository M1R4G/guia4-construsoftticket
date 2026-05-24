import { useState } from "react";
import InputField from "../components/InputField";
import FormMessage from "../components/FormMessage";
import { createTicket } from "../services/ticketService";

export default function CreateTicket() {
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: ""
  });

<<<<<<< HEAD
  const [errors, setErrors] = useState({});
=======
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
<<<<<<< HEAD

    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.titulo.trim()) {
      newErrors.titulo = "El título es obligatorio.";
    } else if (formData.titulo.trim().length < 5) {
      newErrors.titulo =
        "El título debe tener al menos 5 caracteres.";
    }

    if (!formData.descripcion.trim()) {
      newErrors.descripcion = "La descripción es obligatoria.";
    } else if (formData.descripcion.trim().length < 10) {
      newErrors.descripcion =
        "La descripción debe tener al menos 10 caracteres.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
=======
  };

  const isFormValid = () => {
    return (
      formData.titulo.trim().length > 0 &&
      formData.descripcion.trim().length > 0
    );
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

<<<<<<< HEAD
    setMessage("");
    setMessageType("");

    if (!validateForm()) {
=======
    if (!isFormValid()) {
      setMessageType("error");
      setMessage("Debe completar el título y la descripción del ticket.");
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
      return;
    }

    try {
      setIsSubmitting(true);
<<<<<<< HEAD
=======
      setMessage("");
      setMessageType("");
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc

      const result = await createTicket({
        titulo: formData.titulo.trim(),
        descripcion: formData.descripcion.trim()
      });

      setMessageType("success");
<<<<<<< HEAD
      setMessage(result.mensaje);
=======
      setMessage(result.mensaje || "Ticket registrado correctamente.");
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc

      setFormData({
        titulo: "",
        descripcion: ""
      });
<<<<<<< HEAD

      setErrors({});
    } catch (error) {
      console.error(error);

      setMessageType("error");

      setMessage(
        "No se pudo registrar el ticket. Verifique la información ingresada."
      );
=======
    } catch (error) {
      setMessageType("error");
      setMessage("No se pudo registrar el ticket. Revise la conexión con la API.");
      console.error("Error al registrar ticket:", error);
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Registro de Ticket</h1>

<<<<<<< HEAD
=======
      <p>
        Complete la información básica de la incidencia técnica. Los datos
        ingresados deben ser claros para facilitar su atención posterior.
      </p>

>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
      <form onSubmit={handleSubmit}>
        <InputField
          label="Título del ticket"
          name="titulo"
          value={formData.titulo}
<<<<<<< HEAD
          placeholder="Ejemplo: Equipo no enciende"
          required={true}
          onChange={handleChange}
          error={errors.titulo}
        />

        <div>
          <label htmlFor="descripcion">
            Descripción de la incidencia
          </label>

=======
          placeholder="Ejemplo: PC no enciende"
          required={true}
          onChange={handleChange}
        />

        <div>
          <label htmlFor="descripcion">Descripción de la incidencia</label>
          
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
<<<<<<< HEAD
            placeholder="Describa detalladamente el problema"
            rows="5"
            onChange={handleChange}
          />

          {errors.descripcion && (
            <p>
              {errors.descripcion}
            </p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Registrando..."
            : "Registrar ticket"}
        </button>
      </form>

      <FormMessage
        type={messageType}
        message={message}
      />
    </main>
  );
}
=======
            placeholder="Describa brevemente el problema encontrado"
            required
            rows="5"
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registrando..." : "Registrar ticket"}
        </button>
      </form>

      <FormMessage type={messageType} message={message} />
    </main>
  );
}
>>>>>>> 5c77d892771769451cdf2fa3a21de466f35469fc
