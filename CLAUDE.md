# BY SOLUTION 홈페이지

BY SOLUTION의 회사 소개, 장비 소싱, 소재·부품을 안내하는 정적 사이트입니다. 이 폴더는 공개본 v70의 작업용 사본입니다.

## 작업 위치와 미리보기

- 브라우저에 제공되는 파일이 `dist/`에 있습니다. 빌드 과정 없이 HTML, CSS, JavaScript를 직접 수정합니다.
- 이 폴더에서 `node preview.cjs`를 실행하고 브라우저에서 http://127.0.0.1:4198/ 를 열어 확인합니다. 주소가 `/`로 시작하는 리소스가 있으므로 로컬 HTTP로 미리 봅니다.
- 현재 공개 주소는 https://by-solution.jzzheng.chatgpt.site/ 입니다. 이 폴더를 편집하면 로컬 미리보기에 반영되며 공개본 배포는 별도 작업입니다.

| 언어 | 회사 소개 | 장비 소싱 | 소재·부품 |
| --- | --- | --- | --- |
| 한국어 | `index.html` | `equipment.html` | `materials.html` |
| 영어 | `en.html` | `equipment-en.html` | `materials-en.html` |
| 중국어 | `zh.html` | `equipment-zh.html` | `materials-zh.html` |

- 위 경로는 `dist/` 기준입니다. 장비 상세 페이지도 `dist/`에 있으며 이미지, 스타일, 스크립트, 폰트는 `dist/assets/`에 있습니다.
- CSS와 JS는 버전이 붙은 파일이 여럿 있습니다. 변경하기 전에 대상 HTML이 실제로 참조하는 파일을 확인합니다.
- 공통 레이아웃을 바꾸면 한국어·영어·중국어 페이지와 모바일 화면을 확인합니다. 기존 애니메이션의 일시 정지와 동작 줄이기 설정도 함께 확인합니다.
- 검색 등록은 별도 작업입니다. 실제 도메인과 서비스의 소유권 확인 값이 있을 때 적용합니다.

