import { useRef, useState } from 'react';
import { characters } from './characters';
import { useCursorLook } from '../../hooks/useCursorLook';
import Character from './Character';
import ImageCharacter from './ImageCharacter';

// The character that follows your cursor. Click it (or the chips) to switch.
export default function CharacterStage({ compact = false, shy = false, showPicker = true, label = '' }) {
  const ref = useRef(null);
  const look = useCursorLook(ref);
  const [idx, setIdx] = useState(() => {
    const n = Number(localStorage.getItem('buddy'));
    return n >= 0 && n < characters.length ? n : 0;
  });
  const c = characters[idx];

  const pick = (i) => {
    setIdx(i);
    localStorage.setItem('buddy', String(i));
  };

  return (
    <div className={`stage ${compact ? 'compact' : ''}`} style={{ '--accent': c.accent }}>
      {showPicker && (
        <div className="picker" role="group" aria-label={label}>
          {label && <span>{label}</span>}
          {characters.map((ch, i) => (
            <button key={ch.id} className={i === idx ? 'on' : ''} style={{ '--chip': ch.accent }} onClick={() => pick(i)}>
              {ch.name}
            </button>
          ))}
        </div>
      )}

      <div className="stage-view" ref={ref} onClick={() => pick((idx + 1) % characters.length)} title={c.name}>
        {c.type === 'image' ? (
          <ImageCharacter src={c.src} name={c.name} look={look} />
        ) : (
          <Character variant={c.id} look={look} shy={shy} />
        )}
      </div>
    </div>
  );
}
