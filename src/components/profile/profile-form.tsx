import { useState, type FormEvent } from "react";
import type { Profile } from "@alliumcloud/avatar-sso-internal";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth/use-auth";
import { toastError } from "@/lib/errors";

const FIELDS = [
  { name: "firstName", label: "First name", autoComplete: "given-name", required: true },
  { name: "lastName", label: "Last name", autoComplete: "family-name", required: true },
  { name: "displayName", label: "Display name", autoComplete: "nickname", required: false },
] as const;

type FieldName = (typeof FIELDS)[number]["name"];

const valuesOf = (user: Profile): Record<FieldName, string> => ({
  firstName: user.firstName,
  lastName: user.lastName,
  displayName: user.displayName ?? "",
});

/** Edits the name fields; keyed by the caller on the user so it resets after a save. */
export const ProfileForm = ({ user }: { user: Profile }) => {
  const { updateProfile } = useAuth();
  const [values, setValues] = useState(() => valuesOf(user));
  const [pending, setPending] = useState(false);

  const initial = valuesOf(user);
  const dirty = FIELDS.some(({ name }) => values[name].trim() !== initial[name]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPending(true);
    try {
      await updateProfile({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        displayName: values.displayName.trim(),
      });
      toast.success("Profile updated");
    } catch (error) {
      toastError(error);
    } finally {
      setPending(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <CardHeader>
          <CardTitle>Personal details</CardTitle>
          <CardDescription>This is how you appear across apps that use this account.</CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map(({ name, label, autoComplete, required }) => (
            <div key={name} className="space-y-2">
              <Label htmlFor={name}>{label}</Label>
              <Input
                id={name}
                autoComplete={autoComplete}
                required={required}
                value={values[name]}
                onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
              />
            </div>
          ))}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={user.email} disabled />
          </div>
        </CardContent>

        <CardFooter className="justify-end gap-2 border-t">
          <Button type="button" variant="ghost" disabled={!dirty || pending} onClick={() => setValues(initial)}>
            Reset
          </Button>
          <Button type="submit" disabled={!dirty || pending}>
            {pending && <Loader2 className="animate-spin" />}
            Save changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
