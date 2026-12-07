import { useState } from 'react';
import Box from '@mui/material/Box';

import { SKILL_LEVELS } from '../../utils/skills.js';

const FACE_STYLE = {
  position: 'absolute',
  inset: 0,
  borderRadius: 3,
  p: 3,
  display: 'flex',
  flexDirection: 'column',
  backfaceVisibility: 'hidden',
  textAlign: 'left',
};

/**
 * SkillCard 컴포넌트
 * 앞면에는 기술 이름과 레벨, 뒷면에는 근거를 보여주는 뒤집히는 카드
 *
 * Props:
 * @param {string} name - 기술 이름 [Required]
 * @param {number} level - 숙련도 레벨 1~4 [Required]
 * @param {Array<string>} evidence - 레벨의 근거 목록 [Required]
 * @param {boolean} isBonus - 추가 역량 카드 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * <SkillCard name="React" level={ 3 } evidence={ ['배포 앱 4개'] } />
 */
function SkillCard({ name, level, evidence, isBonus = false }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const levelInfo = SKILL_LEVELS.find((item) => item.level === level);

  const handleToggle = () => setIsFlipped((prev) => !prev);

  /** 카드 안에 제목·목록이 있어 <button> 대신 role="button"을 쓰고, 키보드 조작을 직접 처리한다. */
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle();
    }
  };

  return (
    <Box
      role="button"
      tabIndex={ 0 }
      aria-pressed={ isFlipped }
      aria-label={ `${name}, Lv.${level} ${levelInfo?.name}. 눌러서 근거 ${isFlipped ? '닫기' : '보기'}` }
      onClick={ handleToggle }
      onKeyDown={ handleKeyDown }
      sx={ {
        position: 'relative',
        width: '100%',
        height: 200,
        cursor: 'pointer',
        perspective: '1000px',
        borderRadius: 3,
        userSelect: 'none',
        '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 4 },
      } }
    >
      <Box
        sx={ {
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s ease',
          transform: isFlipped ? 'rotateY(180deg)' : 'none',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        } }
      >
        { /* 앞면 */ }
        <Box
          sx={ {
            ...FACE_STYLE,
            bgcolor: 'background.paper',
            border: 1,
            borderColor: isBonus ? 'primary.main' : 'divider',
            borderStyle: isBonus ? 'dashed' : 'solid',
            justifyContent: 'space-between',
          } }
        >
          <Box>
            { isBonus && (
              <Box component="span" sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.7rem', color: 'primary.dark' } }>
                + BONUS
              </Box>
            ) }
            <Box component="h3" sx={ { m: 0, fontFamily: 'h3.fontFamily', fontSize: '1.35rem', fontWeight: 600 } }>
              { name }
            </Box>
          </Box>
          <Box>
            <Box sx={ { display: 'flex', gap: 0.75, mb: 1 } }>
              { SKILL_LEVELS.map((item) => (
                <Box
                  key={ item.level }
                  sx={ {
                    width: 28,
                    height: 10,
                    borderRadius: 1,
                    bgcolor: item.level <= level ? 'primary.main' : 'divider',
                    transition: 'background-color 0.4s ease',
                  } }
                />
              )) }
            </Box>
            <Box sx={ { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'text.secondary' } }>
              <span>Lv.{ level } { levelInfo?.name }</span>
              <span>근거 보기 ↻</span>
            </Box>
          </Box>
        </Box>

        { /* 뒷면 */ }
        <Box
          sx={ {
            ...FACE_STYLE,
            bgcolor: 'pastel.yellowLight',
            color: 'text.primary',
            border: 1,
            borderColor: 'pastel.yellow',
            transform: 'rotateY(180deg)',
          } }
        >
          <Box sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.75rem', color: 'pastel.yellowDark', mb: 1.5 } }>
            Lv.{ level } · { levelInfo?.description }
          </Box>
          <Box component="ul" sx={ { m: 0, pl: 2.5, display: 'flex', flexDirection: 'column', gap: 1 } }>
            { evidence.map((item) => (
              <Box component="li" key={ item } sx={ { fontSize: '0.95rem', lineHeight: 1.5 } }>
                { item }
              </Box>
            )) }
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SkillCard;
