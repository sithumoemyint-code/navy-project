const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export function LuckyDrawHeader() {
  return (
    <header className="relative z-10 flex w-full items-start justify-between gap-3 px-4 pt-6 sm:gap-6 sm:px-6 sm:pt-8">
      <img
        src={img('left-logo.webp')}
        alt="My Lucky Light" 
        className="h-auto w-[50%] max-w-[700px] object-contain object-left"
      />
      <div className="flex w-[48%] items-start justify-end gap-2 sm:gap-4 md:gap-9">
        <img
          src={img('middle-logo.webp')}
          alt="My Lucky Light emblem" 
          className="h-auto w-[72%] max-w-[400px] object-contain"
        />
        <img
          src={img('right-logo.webp')}
          alt="Mytel Empower" 
          className="h-auto w-[26%] max-w-[140px] min-w-[48px] object-contain"
        />
      </div>
    </header>
  )
}
