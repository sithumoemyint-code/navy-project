import { Button } from "@/reusable";
import { MdKeyboardArrowLeft } from "react-icons/md";

export function CreatePrizeItem() {
  return (
    <div className="flex flex-1 items-start flex-col">
      <Button variant="ghost" className="w-auto">
        <MdKeyboardArrowLeft />
        Back
      </Button>

      <div>hello world</div>
    </div>
  )
}
