function IngredientGroup({ label, items }) {
  return (
    <div className="ingredient-group">
      <span className="ingredient-group__label">{label}</span>
      {items.map((it) => (
        <div className="ingredient-item" key={it.name}>
          <div className="ingredient-item__name">{it.name}</div>
          <div className="ingredient-item__why">{it.why}</div>
        </div>
      ))}
    </div>
  )
}

export default IngredientGroup
