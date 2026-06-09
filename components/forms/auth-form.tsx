"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const authSchema = z.object({
  email: z.string().email("Informe um e-mail válido."),
  password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres.")
});

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = authSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setMessage(result.error.errors[0]?.message ?? "Revise e tente novamente.");
      return;
    }

    setMessage(
      mode === "login"
        ? "Login validado em mock mode. Ative Supabase Auth para sessão real."
        : "Cadastro validado em mock mode. Ative Supabase Auth e pagamentos para vender."
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {mode === "signup" ? (
        <div className="grid gap-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" name="name" placeholder="Seu nome" />
        </div>
      ) : null}
      <div className="grid gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" placeholder="voce@empresa.com.br" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Senha</Label>
        <Input id="password" name="password" type="password" placeholder="mínimo 6 caracteres" />
      </div>
      {mode === "signup" ? (
        <div className="grid gap-2">
          <Label htmlFor="package">Pacote desejado</Label>
          <Input id="package" name="package" placeholder="Presença Digital Express" />
        </div>
      ) : null}
      {message ? <p className="text-sm text-slate-200">{message}</p> : null}
      <Button type="submit" variant={mode === "signup" ? "whatsapp" : "default"} size="lg">
        {mode === "login" ? "Entrar" : "Começar cadastro"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
