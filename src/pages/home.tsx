import { ArrowRight, Code2, SquareDashedMousePointer, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/auth/use-auth";
import { paths } from "@/routes/paths";

interface Option {
  to: string;
  title: string;
  description: string;
  tag: string;
  Icon: LucideIcon;
}

const OPTIONS: Option[] = [
  {
    to: paths.metahumanSdk,
    title: "Image → MetaHuman · SDK",
    description:
      "Build the flow yourself with the SDK's MetaHuman APIs: upload photos, follow generation, preview, save and open the editor.",
    tag: "Full control",
    Icon: Code2,
  },
  {
    to: paths.metahumanIframe,
    title: "Image → MetaHuman · Iframe",
    description:
      "Drop in the hosted experience with one call. The SDK mounts the iframe and signs the user in for you.",
    tag: "Fastest to ship",
    Icon: SquareDashedMousePointer,
  },
];

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Hi, {user?.firstName || "there"}</h1>
        <p className="mt-1 text-muted-foreground">Pick how you want to turn a photo into a MetaHuman.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
        {OPTIONS.map(({ to, title, description, tag, Icon }) => (
          <Link key={to} to={to} className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
              <CardHeader className="gap-4">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                    {tag}
                  </span>
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription className="leading-relaxed">{description}</CardDescription>
                <span className="flex items-center gap-1 text-sm font-medium text-primary">
                  Open <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
