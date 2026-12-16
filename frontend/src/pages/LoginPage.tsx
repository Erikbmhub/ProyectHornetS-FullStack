import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo-spearhead.png";
import FormField from "../components/FormField.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import { usePageTitle } from "../hooks/usePageTitle.ts";
import { emailPattern } from "../utils/regex.ts";

export default function LoginPage() {
  usePageTitle("Acceder");

  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Si venía de una pantalla privada, volverá allí después de entrar
  const redirectTo = (location.state as { from?: string } | null)?.from ?? "/";

  // Quien ya tiene sesión no necesita ver esta pantalla
  if (isLoggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    // Comprobación en el navegador, antes de molestar al servidor
    const newErrors: Record<string, string> = {};
    if (!emailPattern.test(email.trim())) newErrors.email = "Escribe un email válido.";
    if (!password) newErrors.password = "Escribe tu contraseña.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setFormError((error as Error).message);
      setSubmitting(false);
    }
  }

  return (
    <section className="login">
      <form className="login__panel" onSubmit={(event) => void handleSubmit(event)} noValidate>
        {/* El logo hace de título: el texto alternativo es lo que leen los lectores de pantalla */}
        <h1 className="login__title">
          <img className="login__logo" src={logo} alt="Spearhead" width={769} height={158} />
        </h1>
        <p className="login__text">Acceso para el equipo de ventas</p>

        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />
        <FormField
          id="password"
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />

        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
          {submitting ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </section>
  );
}
