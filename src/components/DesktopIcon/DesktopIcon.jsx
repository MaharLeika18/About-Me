function DesktopIcon({ id, icon, label, selected, onSelect }) {
  const handleClick = (e) => {
    e.stopPropagation();
    onSelect();
  }

  return (
    <div
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      <img src={icon} alt={label} className="desktop-icon__image" draggable={false} />
      <span className="desktop-icon__label">{label}</span>
    </div>
  );
}

export default DesktopIcon;