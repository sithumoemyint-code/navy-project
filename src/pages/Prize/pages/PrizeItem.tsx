import { useState } from "react";
import Vip from "../components/price-items/Vip";
import Tabs from "../components/price-items/Tabs";
import Normal from "../components/price-items/Normal";

export function PrizeItem() {
  const [tab, setTab] = useState("vip"); 

  return (
    <>
      <Tabs value={tab} onValueChange={setTab} defaultValue="vip" />

      {tab === "vip" ? <Vip /> : <Normal />}
    </>
  )
}
