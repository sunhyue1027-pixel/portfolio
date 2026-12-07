import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

/**
 * CodeBlock 컴포넌트
 * 코드를 어두운 상자에 보여주고 복사 버튼을 제공한다.
 *
 * Props:
 * @param {string} code - 표시할 코드 [Required]
 * @param {string} title - 상단 라벨 [Optional, 기본값: 'JSX']
 *
 * Example usage:
 * <CodeBlock code="<Button>OK</Button>" />
 */
function CodeBlock({ code, title = 'JSX' }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1500);
    } catch {
      /** 클립보드 권한이 없는 환경에서는 조용히 무시한다. */
    }
  };

  return (
    <Box sx={ { bgcolor: 'pastel.coconut', color: '#FBF5EF', borderRadius: 3, overflow: 'hidden' } }>
      <Box
        sx={ {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2,
          py: 1,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        } }
      >
        <Box component="span" sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.75rem', opacity: 0.7 } }>
          { title }
        </Box>
        <Button
          size="small"
          onClick={ handleCopy }
          startIcon={ isCopied ? <CheckIcon /> : <ContentCopyIcon /> }
          sx={ { color: 'inherit', px: 1.5 } }
        >
          { isCopied ? '복사됨' : '복사' }
        </Button>
      </Box>
      <Box
        component="pre"
        aria-live="polite"
        sx={ { m: 0, p: 2.5, fontFamily: 'overline.fontFamily', fontSize: '0.85rem', lineHeight: 1.7, overflowX: 'auto' } }
      >
        <code>{ code }</code>
      </Box>
    </Box>
  );
}

export default CodeBlock;
