import { Tabs as TabsComponent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import "./tab.css"

const Tabs = ({ value, onValueChange, defaultValue }: { value: string, onValueChange: (value: string) => void, defaultValue: string }) => {
  return (
    <TabsComponent
        value={value}
        onValueChange={onValueChange}
        defaultValue={defaultValue}
        className="brand-tabs"
    >
        <TabsList variant="line">
            <TabsTrigger value="vip" >VIP MODE</TabsTrigger>
            <TabsTrigger value="normal">NORMAL MODE</TabsTrigger>
        </TabsList>
    </TabsComponent>
  )
}

export default Tabs
