import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import CloseIcon from '@mui/icons-material/Close';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';

const STEP_LABEL_STYLE = {
  fontFamily: 'overline.fontFamily',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  color: 'pastel.skyDark',
  fontWeight: 600,
  mb: 0.75,
};

/**
 * ProjectDialog 컴포넌트
 * 프로젝트 상세를 문제 → 과정 → 결과 순서로 보여주는 창. 모바일에서는 전체 화면으로 열린다.
 *
 * Props:
 * @param {object|null} project - 보여줄 프로젝트, null이면 닫힌 상태 [Required]
 * @param {function} onClose - 닫기 버튼이나 바깥을 눌렀을 때 실행할 함수 [Required]
 *
 * Example usage:
 * <ProjectDialog project={ selected } onClose={ () => setSelected(null) } />
 */
function ProjectDialog({ project, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog
      open={ Boolean(project) }
      onClose={ onClose }
      fullScreen={ isMobile }
      maxWidth="md"
      fullWidth
      aria-labelledby="project-dialog-title"
      slotProps={ { paper: { sx: { borderRadius: { xs: 0, sm: 5 }, bgcolor: 'background.default' } } } }
    >
      { project && (
        <DialogContent sx={ { p: { xs: 3, md: 5 } } }>
          <IconButton aria-label="닫기" onClick={ onClose } sx={ { position: 'absolute', top: 12, right: 12 } }>
            <CloseIcon />
          </IconButton>

          <Box
            component="span"
            sx={ {
              display: 'inline-block',
              bgcolor: 'pastel.coconut',
              color: 'pastel.cream',
              fontFamily: 'overline.fontFamily',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              borderRadius: 999,
              px: 1.25,
              py: 0.5,
              mb: 2,
            } }
          >
            { project.badge }
          </Box>
          <Typography id="project-dialog-title" variant="h3" component="h2" sx={ { fontSize: { xs: '1.6rem', md: '2rem' }, pr: 5 } }>
            { project.title }
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={ { mt: 1 } }>
            { project.summary }
          </Typography>
          <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 } }>
            { project.tags.map((tag) => (
              <Box
                component="span"
                key={ tag }
                sx={ { bgcolor: 'pastel.yellowLight', border: 1, borderColor: 'pastel.yellow', borderRadius: 999, px: 1.5, py: 0.5, fontSize: '0.8rem', fontWeight: 500 } }
              >
                { tag }
              </Box>
            )) }
          </Box>

          <Box sx={ { display: 'flex', flexDirection: 'column', gap: 3, mt: 4 } }>
            <Box>
              <Box sx={ STEP_LABEL_STYLE }>PROBLEM</Box>
              <Typography variant="body1">{ project.problem }</Typography>
            </Box>
            <Box>
              <Box sx={ STEP_LABEL_STYLE }>PROCESS</Box>
              <Box component="ol" sx={ { m: 0, pl: 2.5, display: 'flex', flexDirection: 'column', gap: 1 } }>
                { project.process.map((step) => (
                  <Box component="li" key={ step } sx={ { lineHeight: 1.6 } }>{ step }</Box>
                )) }
              </Box>
            </Box>
            <Box sx={ { bgcolor: 'pastel.skyLight', borderRadius: 3, p: 2.5, borderLeft: 4, borderColor: 'pastel.sky' } }>
              <Box sx={ STEP_LABEL_STYLE }>RESULT</Box>
              <Typography variant="body1" sx={ { fontWeight: 600 } }>{ project.result }</Typography>
            </Box>
          </Box>

          <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, mt: 4 } }>
            { project.demoUrl && (
              <Button variant="contained" href={ project.demoUrl } target="_blank" rel="noopener noreferrer" endIcon={ <LaunchIcon /> }>
                사이트 보기
              </Button>
            ) }
            { project.codeUrl && (
              <Button variant="outlined" href={ project.codeUrl } target="_blank" rel="noopener noreferrer" startIcon={ <GitHubIcon /> }>
                코드 보기
              </Button>
            ) }
          </Box>
        </DialogContent>
      ) }
    </Dialog>
  );
}

export default ProjectDialog;
