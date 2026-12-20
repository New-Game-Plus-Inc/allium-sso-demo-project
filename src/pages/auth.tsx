import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import authEmblem from "@/assets/auth-emblem.svg";
import { CredentialsForm } from "@/components/auth/credentials-form";
import { LinkSentStep } from "@/components/auth/link-sent-step";
import { OtpStep } from "@/components/auth/otp-step";
import type { AuthMode, AuthRequest } from "@/components/auth/types";
import { Brand } from "@/components/layout/brand";
import { Icon, type IconName } from "@/components/shared/icon";
import { Pill } from "@/components/shared/pill";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/context/auth/use-auth";
import { toastError } from "@/lib/errors";

const HEADLINE = "Your identity and your avatar, everywhere.";

const COPY = {
  "sign-in": { title: HEADLINE, description: "Sign in to your Allium account." },
  "sign-up": { title: HEADLINE, description: "Create your Allium account." },
  otp: { title: "Enter your code", description: "Check your inbox for the code." },
  link: { title: "Check your inbox", description: "Your magic link is on its way." },
};

const CAPABILITIES: { icon: IconName; text: string }[] = [
  { icon: "verified_user", text: "Passwordless sign-in" },
  { icon: "face", text: "Photo → MetaHuman" },
  { icon: "auto_awesome", text: "Live streamed editor" },
];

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
    <div className="flex min-h-svh flex-col">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b bg-card px-4 py-4 sm:px-8">
        <Brand />
        <Pill className="text-muted-foreground">Powered by the Allium SSO SDK</Pill>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-8 sm:px-8">
        <section className="w-full max-w-md space-y-6 rounded-xl border bg-card p-6 shadow-xs sm:p-12">
          {sent && (
            <Button variant="ghost" size="sm" className="-ml-2" disabled={pending} onClick={() => setSent(null)}>
              <ArrowLeft /> Back
            </Button>
          )}

          <div className="flex flex-col items-center gap-2 text-center">
            <span className="grid size-12 place-items-center rounded-xl bg-foreground">
              <img src={authEmblem} alt="" />
            </span>
            <h1 className="font-serif text-2xl tracking-[-0.25px] text-balance">{copy.title}</h1>
            <p className="text-sm text-muted-foreground">{copy.description}</p>
          </div>

          {sent?.method === "otp" && (
            <OtpStep email={sent.details.email} pending={pending} onVerify={verify} onResend={resend} />
          )}
          {sent?.method === "magic-link" && (
            <LinkSentStep email={sent.details.email} pending={pending} onResend={resend} />
          )}
          {!sent && (
            <Tabs value={mode} onValueChange={(value) => setMode(value as AuthMode)} className="gap-6">
              <TabsList className="grid w-full grid-cols-2 rounded-full">
                <TabsTrigger value="sign-in" className="rounded-full text-xs">
                  Sign in
                </TabsTrigger>
                <TabsTrigger value="sign-up" className="rounded-full text-xs">
                  Sign up
                </TabsTrigger>
              </TabsList>
              <TabsContent value="sign-in">
                <CredentialsForm mode="sign-in" pending={pending} onSubmit={send} />
              </TabsContent>
              <TabsContent value="sign-up">
                <CredentialsForm mode="sign-up" pending={pending} onSubmit={send} />
              </TabsContent>
            </Tabs>
          )}
        </section>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          {CAPABILITIES.map(({ icon, text }) => (
            <li key={text} className="flex items-center gap-1">
              <Icon name={icon} /> {text}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};

export default AuthPage;
