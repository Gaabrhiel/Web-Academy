
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const onSubmit = (data: RegisterFormData) => {
    // Simulação de cadastro, sem criar uma conta real
    console.log("Cadastro enviado:", {
      name: data.name,
      email: data.email,
    });

    router.push("/");
  };

  return (
    <main className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card border-0 shadow-sm rounded-4 p-4 w-100"
        style={{ maxWidth: "420px" }}
      >
        <h2 className="text-center fw-bold mb-2">
          Criar uma conta
        </h2>

        <p className="text-center text-muted mb-4">
          Cadastre-se para acessar a WA Loja
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Nome completo
            </label>

            <input
              id="name"
              type="text"
              className={`form-control rounded-3 ${
                errors.name ? "is-invalid" : ""
              }`}
              placeholder="Digite seu nome"
              {...register("name", {
                required: "O nome é obrigatório.",
                minLength: {
                  value: 3,
                  message: "O nome deve ter pelo menos 3 caracteres.",
                },
              })}
            />

            {errors.name && (
              <div className="invalid-feedback">
                {errors.name.message}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="register-email" className="form-label">
              E-mail
            </label>

            <input
              id="register-email"
              type="email"
              className={`form-control rounded-3 ${
                errors.email ? "is-invalid" : ""
              }`}
              placeholder="seuemail@exemplo.com"
              {...register("email", {
                required: "O e-mail é obrigatório.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Digite um e-mail válido.",
                },
              })}
            />

            {errors.email && (
              <div className="invalid-feedback">
                {errors.email.message}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="register-password" className="form-label">
              Senha
            </label>

            <input
              id="register-password"
              type="password"
              className={`form-control rounded-3 ${
                errors.password ? "is-invalid" : ""
              }`}
              placeholder="Crie uma senha"
              {...register("password", {
                required: "A senha é obrigatória.",
                minLength: {
                  value: 6,
                  message: "A senha deve ter pelo menos 6 caracteres.",
                },
              })}
            />

            {errors.password && (
              <div className="invalid-feedback">
                {errors.password.message}
              </div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="confirm-password" className="form-label">
              Confirmar senha
            </label>

            <input
              id="confirm-password"
              type="password"
              className={`form-control rounded-3 ${
                errors.confirmPassword ? "is-invalid" : ""
              }`}
              placeholder="Digite a senha novamente"
              {...register("confirmPassword", {
                required: "Confirme sua senha.",
                validate: (value) =>
                  value === getValues("password") ||
                  "As senhas não coincidem.",
              })}
            />

            {errors.confirmPassword && (
              <div className="invalid-feedback">
                {errors.confirmPassword.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3 py-2"
          >
            Cadastrar
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Já possui uma conta?{" "}
          <Link href="/login">
            Faça login
          </Link>
        </p>
      </div>
    </main>
  );
}
