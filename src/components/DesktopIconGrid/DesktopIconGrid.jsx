import { useState, useEffect } from 'react';
import DesktopIcon from '../DesktopIcon/DesktopIcon';

function DesktopIconGrid({ icons }) {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest('.desktop-icon')) {
        setSelectedId(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div className="desktop-icon-grid">
      {icons.map((iconData) => (
        <DesktopIcon
          key={iconData.id}
          id={iconData.id}
          icon={iconData.icon}
          label={iconData.label}
          selected={selectedId === iconData.id}
          onSelect={() => setSelectedId(iconData.id)}
        />
      ))}
    </div>
  );
}

export default DesktopIconGrid;