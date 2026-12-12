import { Button } from "@/reusable";
import { HiOutlineRefresh } from "react-icons/hi";
import { useState } from "react";

type CaptchaProps = {
  onRefresh?: () => void;
  className?: string;
};

export function Captcha({ onRefresh, className }: CaptchaProps) {
  const [captchaCode, setCaptchaCode] = useState("A7K9P2");

  function handleRefresh() {
    setCaptchaCode(Math.random().toString(36).substring(2, 8).toUpperCase());
    onRefresh?.();
  }

  return (
    <div
      className={`flex h-[45px] w-full items-center gap-2 mb-[5px] ${className ?? ""}`}
    >
      <div className="flex h-full min-w-0 flex-1 items-center justify-center rounded-[12px] border border-[#D1D5DB] bg-[#F3F4F6] px-3">
        <span className="select-none font-bold tracking-[5px] text-[#252B3A]">
          {captchaCode}
        </span>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleRefresh}
        aria-label="Refresh captcha"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D1D5DB] bg-white hover:bg-gray-100"
      >
        <HiOutlineRefresh className="size-5" />
      </Button>
    </div>
  );
}
