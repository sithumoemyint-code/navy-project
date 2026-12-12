import { CampaignHeader } from "../components/CampaignHeader";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button, Input, Typography, Captcha } from "@/reusable";
import { useLoginForm } from "@/pages/Login/hooks/LoginUtils";

const backgroundUrl = `${import.meta.env.BASE_URL}images/background.webp`;

export function Login() {
  const { control, handleSubmit } = useLoginForm();

  const onSubmit = (data: any) => {
    // console.log("Login Form Data:", data);
  };
  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-x-hidden font-poppins">
      <img
        src={backgroundUrl}
        alt="Background for Navy"
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-x-0 -top-[20px] z-20">
        <CampaignHeader />
      </div>

      <Card className="relative z-10 mx-4 mt-[50px] w-full max-w-[556px] gap-0 overflow-hidden rounded-[15px] border-0 bg-white py-0 shadow-[0_12px_35px_rgba(0,0,0,0.12)] ring-0 mx-4">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          {/* Login Heading */}
          <div className="flex flex-col items-center gap-1 px-8 pt-8 pb-4 sm:px-[38px]">
            <Typography
              fontFamily="inter"
              weight={600}
              size={24}
              color="#222222"
            >
              Login
            </Typography>

            <Typography
              fontFamily="inter"
              weight={400}
              size={14}
              color="#8B8B8B"
              className="leading-[24px]"
            >
              Please filled your VMY code, phone number and password.
            </Typography>
          </div>

          <CardContent className="flex flex-col gap-4 px-8 pt-0 sm:px-[38px]">
            <Input
              control={control}
              name="vmyCode"
              label="VMY Code"
              required
              type="text"
              inputClassName="h-[45px] w-full rounded-[12px] border border-[#E5E6E7] bg-white px-[14px] py-[11px] 
              text-sm text-[#252525] shadow-none placeholder:text-[#AAAAAA] focus-visible:border-[#F97316] 
              focus-visible:ring-2 focus-visible:ring-[#F97316]/20"
            />

            <Input
              name="phoneNumber"
              control={control}
              label="Phone Number"
              type="tel"
              required
              inputClassName="h-[45px] w-full rounded-[12px] border border-[#E5E6E7] bg-white px-[14px] py-[11px] 
              text-sm text-[#252525] shadow-none placeholder:text-[#AAAAAA] focus-visible:border-[#F97316] 
              focus-visible:ring-2 focus-visible:ring-[#F97316]/20"
            />

            {/* Password */}
            <Input
              name="password"
              control={control}
              label="Password"
              type="password"
              required
              inputClassName="h-[45px] w-full rounded-[12px] border border-[#E5E6E7] bg-white px-[14px] py-[11px] 
              text-sm text-[#252525] shadow-none placeholder:text-[#AAAAAA] focus-visible:border-[#F97316] 
              focus-visible:ring-2 focus-visible:ring-[#F97316]/20"
            />

            <div className="mt-1 flex w-full flex-row flex-nowrap items-end gap-4">
              <div className="w-0 min-w-0 flex-1">
                <Input
                  control={control}
                  name="captchaCode"
                  label="Captcha"
                  type="text"
                  required
                  inputClassName="!h-[45px] min-h-[45px] w-full rounded-[12px] 
                  border border-[#E5E6E7] bg-white px-[14px] 
                  py-[11px] text-sm text-[#252525] shadow-none 
                  placeholder:text-[#AAAAAA] focus-visible:border-[#F97316] 
                  focus-visible:ring-2 focus-visible:ring-[#F97316]/20"
                />
              </div>

              <div className="w-[220px] shrink-0">
                <Captcha
                  className="w-full"
                  onRefresh={() => {
                    console.log("Captcha refreshed");
                  }}
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="mt-9 flex flex-col border-0 bg-transparent px-8 pt-0 pb-8 sm:px-[38px]">
            <Button
              type="submit"
              className="h-[62px] w-full rounded-[15px] border-0 bg-[#496FE0] text-base font-semibold text-white shadow-none transition-colors hover:bg-[#3D60CE]"
            >
              Login
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
