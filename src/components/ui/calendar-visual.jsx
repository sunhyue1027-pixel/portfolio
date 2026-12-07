import Box from '@mui/material/Box';

const WEEK_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** 일정이 있는 날짜와 색 (MO:ON의 카테고리 컬러를 표현) */
const EVENTS = { 3: 'pastel.sky', 8: 'pastel.pink', 12: 'pastel.sky', 17: 'pastel.coconut', 21: 'pastel.pink', 26: 'pastel.sky' };
const TODAY = 17;

/**
 * CalendarVisual 컴포넌트
 * MO:ON 배너에 쓰는 월간 캘린더 모양 장식 그래픽
 *
 * Example usage:
 * <CalendarVisual />
 */
function CalendarVisual() {
  const days = Array.from({ length: 28 }, (_, index) => index + 1);

  return (
    <Box
      aria-hidden="true"
      sx={ {
        width: '100%',
        maxWidth: 380,
        mx: 'auto',
        bgcolor: 'background.paper',
        borderRadius: 5,
        p: { xs: 2, md: 3 },
        boxShadow: '0 24px 48px -24px rgba(59, 36, 20, 0.35)',
      } }
    >
      <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 2 } }>
        <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 700, fontSize: '1.2rem' } }>December</Box>
        <Box sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.75rem', color: 'text.secondary' } }>MO:ON</Box>
      </Box>
      <Box sx={ { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.75, textAlign: 'center' } }>
        { WEEK_DAYS.map((day, index) => (
          <Box key={ `${day}-${index}` } sx={ { fontSize: '0.7rem', color: 'text.secondary', pb: 0.5 } }>{ day }</Box>
        )) }
        { days.map((day) => {
          const isToday = day === TODAY;

          return (
            <Box
              key={ day }
              sx={ {
                aspectRatio: '1 / 1',
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.25,
                fontSize: '0.75rem',
                bgcolor: isToday ? 'pastel.coconut' : 'transparent',
                color: isToday ? 'pastel.cream' : 'text.primary',
              } }
            >
              { day }
              { EVENTS[day] && !isToday && (
                <Box sx={ { width: 6, height: 6, borderRadius: '50%', bgcolor: EVENTS[day] } } />
              ) }
            </Box>
          );
        }) }
      </Box>
      <Box
        sx={ {
          mt: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          bgcolor: 'pastel.skyLight',
          borderRadius: 999,
          px: 1.5,
          py: 0.75,
          fontSize: '0.8rem',
        } }
      >
        <Box sx={ { width: 8, height: 8, borderRadius: '50%', bgcolor: 'pastel.skyDark' } } />
        17일 19:00 · 약속 장소 근처 카페 3곳
      </Box>
    </Box>
  );
}

export default CalendarVisual;
