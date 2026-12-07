import Box from '@mui/material/Box';

/** 조립된 버튼 예시 (브라운 배너 위에 놓인다) */
const SAMPLE_BUTTONS = [
  { label: '✦ Let\'s Play', bgcolor: 'pastel.sky', color: 'text.primary', radius: 999, rotate: -4 },
  { label: 'contained', bgcolor: 'pastel.yellow', color: 'text.primary', radius: 12, rotate: 3 },
  { label: 'outlined', bgcolor: 'transparent', color: 'pastel.cream', radius: 999, rotate: -2, isOutlined: true },
  { label: 'size="large"', bgcolor: 'pastel.pink', color: 'text.primary', radius: 4, rotate: 5 },
];

/**
 * ButtonsVisual 컴포넌트
 * Playground 배너에 쓰는, 여러 모양의 버튼이 쌓인 장식 그래픽
 *
 * Example usage:
 * <ButtonsVisual />
 */
function ButtonsVisual() {
  return (
    <Box
      aria-hidden="true"
      sx={ { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: { xs: 1.5, md: 2.5 }, py: 2 } }
    >
      { SAMPLE_BUTTONS.map((button) => (
        <Box
          key={ button.label }
          sx={ {
            bgcolor: button.bgcolor,
            color: button.color,
            border: button.isOutlined ? '2px solid' : 'none',
            borderColor: 'pastel.cream',
            borderRadius: `${button.radius}px`,
            transform: `rotate(${button.rotate}deg)`,
            px: { xs: 3, md: 4 },
            py: { xs: 1.25, md: 1.75 },
            fontFamily: 'h1.fontFamily',
            fontWeight: 600,
            fontSize: { xs: '1rem', md: '1.25rem' },
          } }
        >
          { button.label }
        </Box>
      )) }
    </Box>
  );
}

export default ButtonsVisual;
