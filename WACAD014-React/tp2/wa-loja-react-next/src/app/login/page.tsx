
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = (data: LoginFormData) => {
    // Simulação de login, sem autenticação real
    console.log("Login enviado para:", data.email);
    router.push("/");
  };

  return (
    <main className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card border-0 shadow-sm rounded-4 p-4 w-100"
        style={{ maxWidth: "420px" }}
      >
        <h2 className="text-center fw-bold mb-2">
          Bem-vindo à WA Loja
        </h2>

        <p className="text-center text-muted mb-4">
          Entre na sua conta para continuar
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              E-mail
            </label>

            <input
              id="email"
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

          <div className="mb-4">
            <label htmlFor="password" className="form-label">
              Senha
            </label>

            <input
              id="password"
              type="password"
              className={`form-control rounded-3 ${
                errors.password ? "is-invalid" : ""
              }`}
              placeholder="Digite sua senha"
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

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3 py-2"
          >
            Entrar
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Não possui uma conta?{" "}
          <Link href="/register">
            Cadastre-se
          </Link>
        </p>
      </div>
    </main>
  );
}
