import alliumMark from "@/assets/allium-mark.svg";

export const Brand = () => (
  <span className="flex items-center gap-2">
    <span className="flex w-7 items-center justify-center rounded-sm bg-foreground p-1">
      <img src={alliumMark} alt="" />
    </span>
    <span className="font-serif text-base font-bold tracking-[-0.1px]">SSO Demo</span>
  </span>
);
