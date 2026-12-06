import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { BrandPanel } from "@/components/auth/brand-panel";
import { CredentialsForm } from "@/components/auth/credentials-form";
import { LinkSentStep } from "@/components/auth/link-sent-step";
import { OtpStep } from "@/components/auth/otp-step";
import type { AuthMode, AuthRequest } from "@/components/auth/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/context/auth/use-auth";
import { toastError } from "@/lib/errors";

const COPY = {
  "sign-in": { title: "Welcome back", description: "Sign in to your account." },
  "sign-up": { title: "Create your account", description: "It only takes a moment." },
  otp: { title: "Enter your code", description: "Check your inbox for the code." },
  link: { title: "Check your inbox", description: "Your magic link is on its way." },
};

const AuthPage = () => {
  const { signIn, signUp, verifyOtp } = useAuth();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [sent, setSent] = useState<AuthRequest | null>(null);
  const [pending, setPending] = useState(false);

  /** Runs an SDK call with the pending state; returns whether it worked. */
  const attempt = async (task: () => Promise<void>) => {
    setPending(true);
    try {
      await task();
      return true;
    } catch (error) {
      toastError(error);
      return false;
    } finally {
      setPending(false);
    }
  };

  const send = (request: AuthRequest) =>
    attempt(async () => {
      if (request.mode === "sign-up") await signUp(request.details, request.method);
      else await signIn(request.details.email, request.method);
      setSent(request);
    });

  /** The account exists after the first send, so a resend is always a sign-in. */
  const resend = () =>
    attempt(async () => {
      if (!sent) return;
      await signIn(sent.details.email, sent.method);
      toast.success("Sent again");
    });

  const verify = (code: string) => {
    if (sent) void attempt(() => verifyOtp(sent.details.email, code));
  };

  const copy = COPY[sent ? (sent.method === "otp" ? "otp" : "link") : mode];

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <BrandPanel />

      <main className="flex items-center justify-center p-6 sm:p-12">
        <Card className="w-full max-w-md border-0 shadow-none sm:border sm:shadow-sm">
          <CardHeader className="space-y-1">
            {sent && (
              <Button
                variant="ghost"
                size="sm"
                className="-ml-2 mb-2 w-fit"
                disabled={pending}
                onClick={() => setSent(null)}
              >
                <ArrowLeft /> Back
              </Button>
            )}
            <CardTitle className="text-2xl tracking-tight">{copy.title}</CardTitle>
            <CardDescription>{copy.description}</CardDescription>
          </CardHeader>

          <CardContent>
            {sent?.method === "otp" && (
              <OtpStep email={sent.details.email} pending={pending} onVerify={verify} onResend={resend} />
            )}
            {sent?.method === "magic-link" && (
              <LinkSentStep email={sent.details.email} pending={pending} onResend={resend} />
            )}
            {!sent && (
              <Tabs value={mode} onValueChange={(value) => setMode(value as AuthMode)}>
                <TabsList className="mb-6 grid w-full grid-cols-2">
                  <TabsTrigger value="sign-in">Sign in</TabsTrigger>
                  <TabsTrigger value="sign-up">Sign up</TabsTrigger>
                </TabsList>
                <TabsContent value="sign-in">
                  <CredentialsForm mode="sign-in" pending={pending} onSubmit={send} />
                </TabsContent>
                <TabsContent value="sign-up">
                  <CredentialsForm mode="sign-up" pending={pending} onSubmit={send} />
                </TabsContent>
              </Tabs>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AuthPage;
