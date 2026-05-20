type MiniProductMockupProps = {
  variant: 'cut' | 'separate' | 'measure'
}

export function MiniProductMockup({ variant }: MiniProductMockupProps) {
  return (
    <div className={`mini-board mini-board--${variant}`} aria-hidden="true">
      <div className="mini-board__grain" />
      <div className="mini-board__zone" />
      <div className="mini-board__compartments">
        <i />
        <i />
        <i />
      </div>
      {variant === 'cut' ? <div className="mini-board__knife" /> : null}
      {variant === 'measure' ? <div className="mini-board__screen">120 g</div> : null}
    </div>
  )
}

