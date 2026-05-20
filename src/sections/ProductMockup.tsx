type ProductMockupProps = {
  className?: string
}

export function ProductMockup({ className = '' }: ProductMockupProps) {
  return (
    <div className={`product-stage ${className}`.trim()} role="img" aria-label="Mockup de PrepBoard">
      <div className="board board--premium">
        <div className="board__shadow" />
        <div className="board__grain" />
        <div className="board__cut-zone" />
        <div className="board__screen">
          <span>120 g</span>
        </div>
        <div className="board__ingredients-top">
          <i className="ingredient ingredient--rosemary" />
          <i className="ingredient ingredient--onion" />
          <i className="ingredient ingredient--cube" />
        </div>
        <div className="board__compartments">
          <div className="compartment compartment--green">
            <i className="ingredient ingredient--leaf" />
            <i className="ingredient ingredient--green" />
          </div>
          <div className="compartment compartment--orange">
            <i className="ingredient ingredient--orange" />
            <i className="ingredient ingredient--orange-soft" />
          </div>
          <div className="compartment compartment--beige">
            <i className="ingredient ingredient--beige" />
            <i className="ingredient ingredient--beige-soft" />
          </div>
        </div>
      </div>
    </div>
  )
}
