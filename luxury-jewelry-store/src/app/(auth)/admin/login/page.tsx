"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-12 sm:px-6">
      <Card className="w-full space-y-6 p-8">
        <div className="space-y-2 text-center">
          <h1 className="script-title text-5xl">Admin Login</h1>
          <p className="text-sm text-muted">Access the secure admin dashboard.</p>
        </div>
        <div className="space-y-4">
          <Input placeholder="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button
            className="w-full"
            onClick={() => signIn("credentials", { email, password, callbackUrl: "/admin/dashboard" })}
          >
            Sign in
          </Button>
        </div>
      </Card>
    </main>
  );
}