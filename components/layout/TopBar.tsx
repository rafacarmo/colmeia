export default function TopBar() {
  return (
    <div className="bg-ink text-paper">
      <div className="shell flex items-center justify-center py-2.5 text-center text-[12px] font-medium tracking-wide sm:text-[13px]">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>Frete grátis acima de R$199</span>
          <span className="text-honey" aria-hidden="true">·</span>
          <span>5% OFF no Pix</span>
          <span className="text-honey" aria-hidden="true">·</span>
          <span>Enviamos para todo o Brasil</span>
        </p>
      </div>
    </div>
  )
}
