function DesktopIcon({ icon, label, onDoubleClick, selected, onClick }) {
  return (
    <div
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      // onClick={onClick}
      // onDoubleClick={onDoubleClick}
    >
      <img src={icon} alt={label} className="desktop-icon__image" draggable={false} />
      <span className="desktop-icon__label">{label}</span>
    </div>
  );
}

export default DesktopIcon;