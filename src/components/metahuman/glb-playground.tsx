import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Body, ClothingMaterialType, ClothingType, Material, Skull } from "@alliumcloud/avatar-sso-internal";
import { Box, ImageOff, Palette, PersonStanding, RefreshCw, ScanFace, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import sso from "@/config/sso.config";
import { toastError } from "@/lib/errors";
import { cn } from "@/lib/utils";

type ClothFilter = "ALL" | ClothingType;
type KindFilter = "ALL" | ClothingMaterialType;

const CLOTH_FILTERS: { value: ClothFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "TOP", label: "Tops" },
  { value: "BOTTOM", label: "Bottoms" },
  { value: "SHOES", label: "Shoes" },
];

const KIND_FILTERS: { value: KindFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "TEXTURE", label: "Textures" },
  { value: "SHADER", label: "Shaders" },
];

const GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";

/** SDK-only asset browser. Rendering and composition intentionally live in the hosted iframe. */
export const GlbPlayground = () => {
  const [heads, setHeads] = useState<Skull[]>([]);
  const [bodies, setBodies] = useState<Body[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [materialsLoading, setMaterialsLoading] = useState(true);
  const [clothType, setClothType] = useState<ClothFilter>("ALL");
  const [kind, setKind] = useState<KindFilter>("ALL");
  const [reloadKey, setReloadKey] = useState(0);

  // heads and bodies: reload on refresh only
  useEffect(() => {
    let cancelled = false;
    Promise.all([sso.skullGetAll(), sso.bodyGetAll()])
      .then(([nextHeads, nextBodies]) => {
        if (cancelled) return;
        setHeads(nextHeads);
        setBodies(nextBodies);
      })
      .catch((error) => !cancelled && toastError(error))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // materials: the cloth-type filter goes to the API, so refetch when it changes
  useEffect(() => {
    let cancelled = false;
    sso
      .materialGetAll(clothType === "ALL" ? {} : { type: clothType })
      .then((next) => !cancelled && setMaterials(next))
      .catch((error) => !cancelled && toastError(error))
      .finally(() => !cancelled && setMaterialsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [clothType, reloadKey]);

  const shown = useMemo(() => (kind === "ALL" ? materials : materials.filter((m) => m.type === kind)), [materials, kind]);
  const refresh = useCallback(() => {
    setLoading(true);
    setMaterialsLoading(true);
    setReloadKey((k) => k + 1);
  }, []);
  const changeClothType = useCallback((next: ClothFilter) => {
    setMaterialsLoading(true);
    setClothType(next);
  }, []);
  const busy = loading || materialsLoading;

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-lg font-semibold">Avatar asset library</p>
          <p className="mt-1 text-sm text-muted-foreground">Heads, bodies, and textures available to this signed-in user.</p>
        </div>
        <Button variant="outline" className="w-full sm:w-auto" onClick={refresh} disabled={busy}>
          <RefreshCw className={cn(busy && "animate-spin")} /> Refresh assets
        </Button>
      </div>

      <div className="space-y-8">
        <AssetSection title="Heads" description="Saved avatar and MetaHuman heads" Icon={ScanFace} loading={loading} count={heads.length} empty="No heads are available yet.">
          {heads.map((head) => (
            <AssetCard key={head.id} Placeholder={ScanFace} image={head.previewUrl} name={head.name} meta={`${head.provider === "METAHUMAN" ? "MetaHuman" : "Avatar"} · ${head.gender.toLowerCase()}`} />
          ))}
        </AssetSection>

        <AssetSection title="Bodies" description="Available body shapes" Icon={Box} loading={loading} count={bodies.length} empty="No bodies are available for this project.">
          {bodies.map((body) => (
            <AssetCard key={body.id} Placeholder={PersonStanding} name={body.name} meta={`${body.shape.toLowerCase()} · ${body.height.toLowerCase()}`} />
          ))}
        </AssetSection>

        <AssetSection
          title="Textures"
          description="Clothing textures and shaders"
          Icon={Palette}
          loading={materialsLoading}
          count={shown.length}
          empty="No materials match these filters."
          toolbar={
            <div className="flex flex-wrap gap-2">
              <FilterGroup label="Cloth" options={CLOTH_FILTERS} value={clothType} onChange={changeClothType} />
              <FilterGroup label="Kind" options={KIND_FILTERS} value={kind} onChange={setKind} />
            </div>
          }
        >
          {shown.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </AssetSection>
      </div>
    </section>
  );
};

const AssetSection = ({
  title,
  description,
  Icon,
  loading,
  count,
  empty,
  toolbar,
  children,
}: {
  title: string;
  description: string;
  Icon: LucideIcon;
  loading: boolean;
  count: number;
  empty: string;
  toolbar?: ReactNode;
  children: ReactNode;
}) => (
  <div className="space-y-3">
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="font-medium">
            {title}
            {!loading && <span className="ml-2 text-xs font-normal text-muted-foreground">{count}</span>}
          </p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      {toolbar}
    </div>
    {loading ? (
      <div className={GRID}>
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="aspect-[4/5] w-full rounded-xl" />
        ))}
      </div>
    ) : count ? (
      <div className={GRID}>{children}</div>
    ) : (
      <div className="flex min-h-30 items-center justify-center rounded-xl border border-dashed px-5 text-center text-sm text-muted-foreground">{empty}</div>
    )}
  </div>
);

const FilterGroup = <T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) => (
  <div role="group" aria-label={label} className="flex flex-wrap rounded-lg border bg-muted/40 p-0.5">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        aria-pressed={value === o.value}
        onClick={() => onChange(o.value)}
        className={cn(
          "rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
          value === o.value && "bg-background text-foreground shadow-sm",
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const AssetCard = ({ image, swatch, Placeholder = ImageOff, name, meta }: { image?: string | null; swatch?: string; Placeholder?: LucideIcon; name: string; meta: string }) => {
  const [failed, setFailed] = useState(false);
  const showImage = !!image && !failed;
  return (
    <article className="min-w-0 overflow-hidden rounded-xl border bg-background">
      {showImage ? (
        <img src={image} alt="" loading="lazy" onError={() => setFailed(true)} className="aspect-square w-full bg-muted object-cover" />
      ) : swatch ? (
        <div className="aspect-square w-full" style={{ background: swatch }} />
      ) : (
        <div className="grid aspect-square w-full place-items-center bg-linear-to-br from-muted to-muted/40 text-muted-foreground/60">
          <Placeholder className="size-1/3" strokeWidth={1.25} />
        </div>
      )}
      <div className="space-y-1 p-2">
        <p className="truncate text-xs font-medium" title={name}>
          {name}
        </p>
        <p className="truncate text-[11px] text-muted-foreground">{meta}</p>
      </div>
    </article>
  );
};

/** "ff7e5ffeb47b" -> a CSS gradient (or flat color for one) */
const shaderBackground = (hex: string | null) => {
  const colors = hex?.match(/[0-9a-f]{6}/gi)?.map((c) => `#${c}`) ?? [];
  if (!colors.length) return undefined;
  return colors.length === 1 ? colors[0] : `linear-gradient(135deg, ${colors.join(", ")})`;
};

const MaterialCard = ({ material }: { material: Material }) => {
  const uses = material.relevantTypes.length ? material.relevantTypes.map((t) => t.toLowerCase()).join(", ") : "any cloth";
  return (
    <AssetCard
      image={material.thumbUrl ?? (material.type === "TEXTURE" ? material.textureUrl : null)}
      swatch={shaderBackground(material.shaderColor)}
      name={material.name}
      meta={`${material.type === "TEXTURE" ? "Texture" : "Shader"} · ${uses}`}
    />
  );
};
