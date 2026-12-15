import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin } from "lucide-react";
import { footerData } from "../../src/components/data/footerData";
import SocialLinks from "../components/ui/SocialLink/SocialLink";
import Title from "../components/ui/title/Title";
import { contactSchema } from "../validations/contactSchema";

import Facebook from "../../src/assets/icons/facebook.png";
import Instagram from "../../src/assets/icons/instagram.png";
import Whatsapp from "../../src/assets/icons/whatsapp.png";

import "./ContactPage.css";

const studioSocials = {
  facebook: { url: "https://facebook.com", icon: Facebook },
  instagram: { url: "https://instagram.com", icon: Instagram },
  whatsapp: {
    url: `https://wa.me/${footerData.contact.phoneHref.replace("+", "")}`,
    icon: Whatsapp,
  },
};

export default function ContactPage() {
  const { contact, studioName } = footerData;
  const [status, setStatus] = useState("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      nombre: "",
      correo: "",
      telefono: "",
      servicio: "",
      mensaje: "",
      privacidad: false,
    },
  });

  const onSubmit = async (data) => {
    setStatus("idle");
    try {
      
      await new Promise((resolve) => setTimeout(resolve, 1200));
      console.log(data);
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <Title page="contact" />
        <div className="contact__grid">
          <div className="contact__info-col">
            <ul className="footer__contact contact__info">
              <li>
                <Phone size={28} aria-hidden="true" />
                <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
              </li>
              <li>
                <Mail size={28} aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <MapPin size={28} aria-hidden="true" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    contact.address,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver ubicación: ${contact.address}`}
                >
                  {contact.address}
                </a>
              </li>
            </ul>

            <div className="contact__hours-card">
              <h3>Horarios</h3>
              <ul>
                <li>
                  <span>Lunes a sábado</span>
                  <span>8:00 am – 8:00 pm</span>
                </li>
                <li className="contact__hours-closed">
                  <span>Domingo</span>
                  <span>Cerrado</span>
                </li>
              </ul>
            </div>

            <div className="contact__socials-row">
              <span>Síguenos:</span>
              <SocialLinks
                items={studioSocials}
                ownerName={studioName}
                className="contact__social-icons"
              />
            </div>
          </div>

          <div className="contact__form-card">
            <div className="contact__form-inner">
              <h2>Reservar cita</h2>
              <p className="contact__form-subtitle">
                Cuéntanos tu idea. Nuestro equipo te orientará.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="contact__form"
                noValidate
              >
                <div className="form-group">
                  <label htmlFor="nombre">Nombre</label>
                  <input
                    type="text"
                    id="nombre"
                    placeholder="Tu nombre completo"
                    aria-invalid={errors.nombre ? "true" : "false"}
                    aria-describedby={
                      errors.nombre ? "nombre-error" : undefined
                    }
                    {...register("nombre")}
                  />
                  {errors.nombre && (
                    <p id="nombre-error" className="form-error" role="alert">
                      {errors.nombre.message}
                    </p>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="correo">Correo</label>
                    <input
                      type="email"
                      id="correo"
                      placeholder="tu@email.com"
                      aria-invalid={errors.correo ? "true" : "false"}
                      aria-describedby={
                        errors.correo ? "correo-error" : undefined
                      }
                      {...register("correo")}
                    />
                    {errors.correo && (
                      <p id="correo-error" className="form-error" role="alert">
                        {errors.correo.message}
                      </p>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="telefono">WhatsApp o teléfono</label>
                    <input
                      type="tel"
                      id="telefono"
                      placeholder="Tu número de contacto"
                      aria-invalid={errors.telefono ? "true" : "false"}
                      aria-describedby={
                        errors.telefono ? "telefono-error" : undefined
                      }
                      {...register("telefono")}
                    />
                    {errors.telefono && (
                      <p
                        id="telefono-error"
                        className="form-error"
                        role="alert"
                      >
                        {errors.telefono.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="servicio">Servicio</label>
                  <select
                    id="servicio"
                    aria-invalid={errors.servicio ? "true" : "false"}
                    aria-describedby={
                      errors.servicio ? "servicio-error" : undefined
                    }
                    {...register("servicio")}
                  >
                    <option value="" disabled>
                      Selecciona un servicio
                    </option>
                    <option value="diseno-personalizado">
                      Diseño personalizado
                    </option>
                    <option value="linea-fina-geometria">
                      Línea fina / Geometría sagrada
                    </option>
                    <option value="cover-up">Cover-up / Restauración</option>
                    <option value="asesoria-cita">Asesoría y cotización</option>
                  </select>
                  {errors.servicio && (
                    <p id="servicio-error" className="form-error" role="alert">
                      {errors.servicio.message}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="mensaje">
                    Describe el tatuaje que quieres hacerte
                  </label>
                  <textarea
                    id="mensaje"
                    rows="3"
                    placeholder="Cuéntanos tu idea, tamaño y zona del cuerpo..."
                    aria-invalid={errors.mensaje ? "true" : "false"}
                    aria-describedby={
                      errors.mensaje ? "mensaje-error" : undefined
                    }
                    {...register("mensaje")}
                  ></textarea>
                  {errors.mensaje && (
                    <p id="mensaje-error" className="form-error" role="alert">
                      {errors.mensaje.message}
                    </p>
                  )}
                </div>

                <label className="contact__checkbox">
                  <input
                    type="checkbox"
                    aria-invalid={errors.privacidad ? "true" : "false"}
                    aria-describedby={
                      errors.privacidad ? "privacidad-error" : undefined
                    }
                    {...register("privacidad")}
                  />
                  <span>
                    Acepto el tratamiento de mis datos personales según la{" "}
                    <a href="#privacidad" className="contact__policy-link">
                      política de privacidad
                    </a>
                    .
                  </span>
                </label>
                {errors.privacidad && (
                  <p id="privacidad-error" className="form-error" role="alert">
                    {errors.privacidad.message}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact__submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "ENVIANDO…" : "RESERVAR CITA"}
                </button>

                <div
                  className="contact__status"
                  role="status"
                  aria-live="polite"
                >
                  {status === "success" && (
                    <p className="contact__status-msg contact__status-msg--success">
                      ¡Gracias! Recibimos tu solicitud y te contactaremos
                      pronto.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="contact__status-msg contact__status-msg--error">
                      No pudimos enviar tu solicitud. Por favor, inténtalo de
                      nuevo.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
