# BV MV Player

BV Korea 음악 · 영상 플레이어 (Windows)

## 설치

- 설치 파일: https://github.com/syoa12345-beep/BV_Player2/releases/latest/download/BV_MV_Player_Setup.exe
- 또는 `BV_MV_Player_setup.bat` 를 내려받아 실행 (최신 설치 파일을 받아 자동으로 실행)

"Windows의 PC 보호" 창이 뜨면 **추가 정보 → 실행** 을 누르세요.

음원 파일(mp3, wav, flac, m4a, aac, ogg, opus, mp4, webm, mov, mkv)을 더블클릭하면 BV MV Player로 열려 **바로 재생**됩니다. 처음 한 번만 파일 우클릭 → 연결 프로그램 → BV MV Player → "항상"을 고르면 기본 앱이 됩니다.

## 업데이트

- **자동**: 설치된 앱을 켜면 새 버전을 확인해서 받아 두고, "지금 업데이트"를 누르거나 앱을 끌 때 설치합니다.
- **수동**: 설치 파일(또는 `BV_MV_Player_setup.bat`)을 다시 실행하면 최신 버전이 됩니다.

## 삭제

Windows 설정 → 앱 → 설치된 앱 → BV MV Player

## 개발자 (업데이트 올리는 법)

1. 기능을 고친 **`BV_MV_Player.html` 파일 하나**를 이 저장소 첫 화면에 끌어다 놓고 Commit 합니다. (같은 이름이면 덮어씁니다)
2. 자동으로 GitHub Actions 가 시작되어 버전을 올리고(1.0.실행번호) 설치 파일을 만들어 **Releases** 에 올립니다. (약 3~5분)
3. 사용자 앱이 다음에 켜질 때 스스로 업데이트합니다.

설명 파일(`*.md`, `*.txt`), `*.bat`, 루트의 `index.html` 만 고칠 때는 새 버전을 만들지 않습니다.

## 구조

```
BV_MV_Player.html   플레이어 본체 (기능을 고칠 때 이 파일 하나만 올리면 됨)
app/                아이콘 등
build/              아이콘, 설치 프로그램 설정
main.js             앱 실행 · 파일 열기
updater.js          자동 업데이트
preload.js          화면과 앱 연결
package.json        앱 정보 · 빌드 설정
.github/workflows/  릴리스 자동 빌드
index.html          다운로드 안내 페이지 (GitHub Pages, 플레이어와 별개)
BV_MV_Player_setup.bat  설치 · 업데이트용 배치 파일
```

© 2026 BV_korea. All rights reserved.
