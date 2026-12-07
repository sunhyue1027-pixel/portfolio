/**
 * Playground 설정값으로 MUI Button JSX 코드 문자열을 만든다.
 * @param {object} options - 버튼 설정
 * @param {string} options.variant - contained | outlined | text
 * @param {string} options.size - small | medium | large
 * @param {number} options.radius - 모서리 둥글기(px)
 * @param {boolean} options.hasIcon - 아이콘 표시 여부
 * @param {string} options.label - 버튼 문구
 * @returns {string} JSX 코드
 */
function buildButtonCode({ variant, size, radius, hasIcon, label }) {
  const safeLabel = label.trim() || 'Button';
  const props = [`variant="${variant}"`, `size="${size}"`];

  if (hasIcon) {
    props.push('startIcon={<AutoAwesomeIcon />}');
  }

  props.push(`sx={{ borderRadius: '${radius}px' }}`);

  return `<Button\n  ${props.join('\n  ')}\n>\n  ${safeLabel}\n</Button>`;
}

export default buildButtonCode;
