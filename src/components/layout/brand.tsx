import alliumMark from "@/assets/allium-mark.svg";

export const Brand = () => (
  <span className="flex items-center gap-2">
    <img src={alliumMark} alt="" className="w-7" />
    <span className="font-serif text-base font-bold tracking-[-0.1px]">SSO Demo</span>
  </span>
);
