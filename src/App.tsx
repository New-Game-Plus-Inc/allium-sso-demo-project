import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const App = () => (
  <main className="grid min-h-svh place-items-center p-6">
    <div className="space-y-4 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">SSO Demo</h1>
      <p className="text-muted-foreground">The foundation is ready. Auth and pages come next.</p>
      <Button onClick={() => toast.success("shadcn is wired up")}>Test toast</Button>
    </div>
    <Toaster richColors />
  </main>
);

export default App;
