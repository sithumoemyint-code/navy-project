const navyLogoUrl = `${import.meta.env.BASE_URL}images/navy_logo.webp`;
const ablLogoUrl = `${import.meta.env.BASE_URL}images/ABL_logo.webp`;
const tv360LogoUrl = `${import.meta.env.BASE_URL}images/TV360_logo.webp`;

export function CampaignHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-start justify-between px-8 py-8">
      <div className="absolute left-1/2 top-2 -translate-x-1/2">
        <img
          src={navyLogoUrl}
          alt="79th Navy Anniversary Campaign Logo"
          className="h-auto w-[340px] object-contain"
        />
      </div>

      <div className="ml-auto flex items-center">
        <div className="flex h-[100px] w-[100px] items-center justify-center rounded-[12.56px]">
          <img
            src={ablLogoUrl}
            alt="ABL Lottery"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex mb-[6px] h-[75px] w-[75px] items-center justify-center rounded-[12.66px]">
          <img
            src={tv360LogoUrl}
            alt="TV360"
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </header>
  );
}
