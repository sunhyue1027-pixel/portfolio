import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';

const STEP_LABEL_STYLE = {
  fontFamily: 'overline.fontFamily',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  color: 'primary.dark',
  mb: 0.75,
};

/**
 * ProjectCard 컴포넌트
 * 프로젝트를 문제 → 과정 → 결과 순서로 보여주는 카드
 *
 * Props:
 * @param {number} index - 프로젝트 번호 (0부터) [Required]
 * @param {object} project - 프로젝트 데이터 (utils/projects.js 형식) [Required]
 *
 * Example usage:
 * <ProjectCard index={ 0 } project={ PROJECTS[0] } />
 */
function ProjectCard({ index, project }) {
  const { title, summary, problem, process, result, tags, demoUrl, codeUrl } = project;

  return (
    <Box
      component="article"
      sx={ {
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 4,
        p: { xs: 3, md: 5 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
        gap: { xs: 3, md: 6 },
      } }
    >
      { /* 왼쪽: 소개 */ }
      <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
        <Box sx={ { fontFamily: 'h1.fontFamily', fontSize: '3rem', fontWeight: 700, lineHeight: 1, color: 'primary.main' } }>
          { String(index + 1).padStart(2, '0') }
        </Box>
        <Typography variant="h3" sx={ { fontSize: { xs: '1.5rem', md: '1.85rem' } } }>
          { title }
        </Typography>
        <Typography variant="body1" color="text.secondary">
          { summary }
        </Typography>
        <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1 } }>
          { tags.map((tag) => (
            <Chip key={ tag } label={ tag } size="small" sx={ { bgcolor: 'secondary.light', fontWeight: 500 } } />
          )) }
        </Box>
        <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, mt: 'auto', pt: 1 } }>
          { demoUrl && (
            <Button variant="contained" href={ demoUrl } target="_blank" rel="noopener noreferrer" endIcon={ <LaunchIcon /> }>
              사이트 보기
            </Button>
          ) }
          { codeUrl && (
            <Button variant="outlined" href={ codeUrl } target="_blank" rel="noopener noreferrer" startIcon={ <GitHubIcon /> }>
              코드 보기
            </Button>
          ) }
        </Box>
      </Box>

      { /* 오른쪽: 문제 → 과정 → 결과 */ }
      <Box sx={ { display: 'flex', flexDirection: 'column', gap: 3 } }>
        <Box>
          <Box sx={ STEP_LABEL_STYLE }>PROBLEM</Box>
          <Typography variant="body1">{ problem }</Typography>
        </Box>
        <Box>
          <Box sx={ STEP_LABEL_STYLE }>PROCESS</Box>
          <Box component="ol" sx={ { m: 0, pl: 2.5, display: 'flex', flexDirection: 'column', gap: 1 } }>
            { process.map((step) => (
              <Box component="li" key={ step } sx={ { lineHeight: 1.6 } }>
                { step }
              </Box>
            )) }
          </Box>
        </Box>
        <Box sx={ { bgcolor: 'background.default', borderRadius: 3, p: 2.5, borderLeft: 4, borderColor: 'primary.main' } }>
          <Box sx={ STEP_LABEL_STYLE }>RESULT</Box>
          <Typography variant="body1" sx={ { fontWeight: 600 } }>{ result }</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectCard;
