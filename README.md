# Block by Block · 프론트엔드 포트폴리오

> I build interfaces, block by block.
> 작은 컴포넌트로 즐거운 화면을 조립하는 신입 프론트엔드 개발자 포트폴리오입니다.

- **배포 주소**: https://sunhyue1027-pixel.github.io/portfolio/
- **기술 스택**: React 19 · Vite · MUI · GitHub Actions

## 섹션 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 헤드라인, CTA, 컬러칩으로 사이트 전체 포인트 컬러 전환 (localStorage 저장) |
| About | 조어 슬로건 "Compo-sable"과 시작·가치관·관심사·목표 카드 |
| Skills | 숙련도 기준(Lv.1~4)을 공개하고, 카드를 뒤집으면 근거가 보이는 증거 기반 스킬 카드 |
| Projects | 문제 → 과정 → 결과로 정리한 프로젝트 (MO:ON, 운동 커뮤니티, UI 컴포넌트 랩) |
| Playground | 버튼을 직접 조립하고 실시간 미리보기와 React 코드를 확인·복사 |
| Contact | 이메일·이력서·GitHub 연락 CTA |

## 내용 수정

- 이름, 이메일, 이력서 링크: `src/utils/profile.js` (빈 값이면 화면에서 자동으로 숨김)
- 프로젝트: `src/utils/projects.js`
- 스킬과 숙련도 기준: `src/utils/skills.js`
- 색상과 폰트: `src/theme.js`

## 로컬 실행

```bash
npm install
npm run dev
```

## 배포

`main` 브랜치에 push 하면 `.github/workflows/deploy.yml`이 빌드 후 GitHub Pages에 배포합니다.
