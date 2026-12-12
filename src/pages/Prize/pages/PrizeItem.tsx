import Vip from "../components/price-items/Vip";
import Tabs from "../components/price-items/Tabs";
import Normal from "../components/price-items/Normal";
import { Button, Typography } from "@/reusable";
import { IoIosAdd } from "react-icons/io";
import { prizeItemUtils } from "../hooks/prizeItemUtils";

export function PrizeItem() {  
  const { tab, setTab, navigate } = prizeItemUtils()
  
  return (
    <>
      <Tabs value={tab} onValueChange={setTab} defaultValue="vip" />
      <div className="mt-9">
        <div className="flex justify-between items-center mb-6">
          <Typography weight={700} color="#2F2F2F" size={24}>
            Prize Items
          </Typography>
          <div>
            <Button type="button" className="bg-[#446FE1] hover:bg-[#446FE1]/80"  onClick={() => navigate("/prize/new")}>
              <IoIosAdd size={28} color="#fff" />
              Add New Prize
            </Button> 
          </div>
        </div>
        {tab === "vip" ? <Vip /> : <Normal />}
      </div>
    </>
  )
}
