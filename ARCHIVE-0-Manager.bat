@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
title ARCHIVE 0 로컬 작업 매니저

set "REPO_URL=https://github.com/KimDomi/ARCHIVE-0.git"
set "BASE_DIR=%~dp0"
if "!BASE_DIR:~-1!"=="\" set "BASE_DIR=!BASE_DIR:~0,-1!"

:MENU
cls
call :DETECT_REPO
echo ============================================================
echo   ARCHIVE 0 로컬 작업 매니저
echo ============================================================
echo   실행 위치 : !BASE_DIR!
if defined REPO_DIR (
  echo   저장소    : !REPO_DIR!  [연결됨]
) else (
  echo   저장소    : 아직 없음 ^(1번으로 다운로드하세요^)
)
echo ------------------------------------------------------------
echo   [1] 저장소 다운로드 ^(Clone^)  - 현재 폴더 아래 ARCHIVE-0 생성
echo   [2] 최신 버전 받기 ^(Pull^)   - GitHub 최신 변경사항 반영
echo   [3] 이미지 반영 + 전체 검증  - media ^> version-assets ^> check
echo   [4] 일반 검증만 실행         - version-assets ^> check
echo   [5] 로컬 미리보기 서버       - http://localhost:8080 열기
echo   [6] 현재 변경 상태 확인      - git status + 최근 커밋 5개
echo   [7] 커밋 및 푸시             - add ^> commit ^> push ^(main^)
echo   [8] Cloudflare 배포          - npm run deploy
echo   [9] 폴더 탐색기 열기         - 저장소 / red / blue 원본 폴더
echo   [0] 종료
echo ============================================================
echo.
set "CHOICE="
set /p "CHOICE=원하는 작업 번호를 입력하세요 [0-9]: "

if "!CHOICE!"=="1" goto :DO_CLONE
if "!CHOICE!"=="2" goto :DO_PULL
if "!CHOICE!"=="3" goto :DO_MEDIA_CHECK
if "!CHOICE!"=="4" goto :DO_CHECK
if "!CHOICE!"=="5" goto :DO_DEV
if "!CHOICE!"=="6" goto :DO_STATUS
if "!CHOICE!"=="7" goto :DO_PUSH
if "!CHOICE!"=="8" goto :DO_DEPLOY
if "!CHOICE!"=="9" goto :DO_OPEN_FOLDER
if "!CHOICE!"=="0" goto :EOF

echo.
echo [안내] 0~9 사이의 번호를 입력해 주세요.
pause
goto :MENU

:DETECT_REPO
set "REPO_DIR="
if exist "!BASE_DIR!\.git" (
  set "REPO_DIR=!BASE_DIR!"
) else if exist "!BASE_DIR!\ARCHIVE-0\.git" (
  set "REPO_DIR=!BASE_DIR!\ARCHIVE-0"
)
exit /b 0

:REQUIRE_GIT
where git >nul 2>&1
if errorlevel 1 (
  echo.
  echo [오류] Git이 설치되어 있지 않거나 PATH에 없습니다.
  echo        https://git-scm.com/download/win 에서 Git을 설치해 주세요.
  exit /b 1
)
exit /b 0

:REQUIRE_NODE
where npm >nul 2>&1
if errorlevel 1 (
  echo.
  echo [오류] Node.js ^(npm^)가 설치되어 있지 않거나 PATH에 없습니다.
  echo        https://nodejs.org 에서 Node.js ^(22 LTS 권장^)를 설치해 주세요.
  exit /b 1
)
exit /b 0

:REQUIRE_REPO
if not defined REPO_DIR (
  echo.
  echo [안내] 아직 ARCHIVE-0 저장소가 다운로드되지 않았습니다.
  echo        먼저 [1] 저장소 다운로드 ^(Clone^)를 실행해 주세요.
  exit /b 1
)
exit /b 0

:DO_CLONE
echo.
call :REQUIRE_GIT
if errorlevel 1 (
  pause
  goto :MENU
)
if defined REPO_DIR (
  echo [안내] 이미 저장소가 존재합니다: !REPO_DIR!
  echo        최신 내용을 받으려면 [2] 최신 버전 받기 ^(Pull^)를 사용하세요.
  pause
  goto :MENU
)
set "TARGET_DIR=!BASE_DIR!\ARCHIVE-0"
if exist "!TARGET_DIR!" (
  echo [오류] "!TARGET_DIR!" 폴더가 이미 존재하지만 Git 저장소가 아닙니다.
  echo        폴더 이름을 바꾸거나 비운 뒤 다시 시도해 주세요.
  pause
  goto :MENU
)
echo [진행] 저장소를 다운로드합니다...
echo        대상: !TARGET_DIR!
echo.
git clone "!REPO_URL!" "!TARGET_DIR!"
if errorlevel 1 (
  echo.
  echo [실패] 저장소 다운로드 중 오류가 발생했습니다. 네트워크 또는 GitHub 로그인 상태를 확인해 주세요.
) else (
  echo.
  echo [완료] ARCHIVE-0 저장소 다운로드가 완료되었습니다!
)
pause
goto :MENU

:DO_PULL
echo.
call :REQUIRE_GIT
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo [진행] GitHub 원격 저장소에서 최신 버전을 가져옵니다...
echo.
git pull --rebase --autostash origin main
if errorlevel 1 (
  echo.
  echo [실패] 최신화 중 충돌 또는 오류가 발생했습니다.
  echo        충돌을 취소하려면 저장소 폴더에서 "git rebase --abort" 를 실행하세요.
) else (
  echo.
  echo [완료] 로컬 저장소가 최신 상태로 동기화되었습니다.
)
popd
pause
goto :MENU

:DO_MEDIA_CHECK
echo.
call :REQUIRE_NODE
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo [안내] resources\raw\red 또는 blue 원본 이미지를 변환하고 전체 테스트를 실행합니다.
echo        ^(Python 3 + Pillow가 필요합니다.^)
echo.
echo [1/3] npm run media 실행 중...
call npm run media
if errorlevel 1 (
  echo.
  echo [실패] 이미지 변환^(npm run media^)에 실패했습니다. Python 3 및 Pillow 설치 여부를 확인하세요.
  popd
  pause
  goto :MENU
)
echo.
echo [2/3] npm run version-assets 실행 중...
call npm run version-assets
if errorlevel 1 (
  echo.
  echo [실패] 에셋 버전 갱신에 실패했습니다.
  popd
  pause
  goto :MENU
)
echo.
echo [3/3] npm run check 실행 중...
call npm run check
if errorlevel 1 (
  echo.
  echo [실패] 구문 검사 또는 단위 테스트에서 오류가 발견되었습니다.
) else (
  echo.
  echo [완료] 이미지 변환, 에셋 해시 갱신, 전체 테스트를 모두 통과했습니다!
)
popd
pause
goto :MENU

:DO_CHECK
echo.
call :REQUIRE_NODE
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo [1/2] npm run version-assets 실행 중...
call npm run version-assets
if errorlevel 1 (
  echo.
  echo [실패] 에셋 버전 갱신에 실패했습니다.
  popd
  pause
  goto :MENU
)
echo.
echo [2/2] npm run check 실행 중...
call npm run check
if errorlevel 1 (
  echo.
  echo [실패] 구문 검사 또는 단위 테스트에서 오류가 발견되었습니다.
) else (
  echo.
  echo [완료] 에셋 해시 갱신 및 전체 테스트를 모두 통과했습니다!
)
popd
pause
goto :MENU

:DO_DEV
echo.
call :REQUIRE_NODE
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo [진행] 로컬 미리보기 서버를 시작합니다: http://localhost:8080
echo        종료하려면 이 창에서 Ctrl + C 를 누른 뒤 Y 를 입력하세요.
echo.
start "" "http://localhost:8080"
call npm run dev
popd
pause
goto :MENU

:DO_STATUS
echo.
call :REQUIRE_GIT
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo === 현재 브랜치 및 변경 파일 ===
git status -sb
echo.
echo === 최근 커밋 5개 ===
git log -n 5 --oneline
popd
echo.
pause
goto :MENU

:DO_PUSH
echo.
call :REQUIRE_GIT
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
echo === 변경된 파일 목록 ===
git status -s
echo.
set "HAS_CHANGES="
for /f "delims=" %%i in ('git status --porcelain') do set "HAS_CHANGES=1"
if not defined HAS_CHANGES (
  echo [안내] 커밋할 변경 사항이 없습니다.
  popd
  pause
  goto :MENU
)
set "COMMIT_MSG="
set /p "COMMIT_MSG=커밋 메시지를 입력하세요 (그냥 엔터 시 자동 생성): "
if "!COMMIT_MSG!"=="" (
  for /f "delims=" %%t in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "NOW_TS=%%t"
  set "COMMIT_MSG=Update ARCHIVE 0 (!NOW_TS!)"
)
echo.
set "COMMIT_MSG=!COMMIT_MSG:"='!"
echo   커밋 메시지: !COMMIT_MSG!
set "CONFIRM="
set /p "CONFIRM=이 내용으로 커밋 및 푸시할까요? [Y/N]: "
if /i not "!CONFIRM!"=="Y" (
  echo [취소] 커밋 및 푸시를 취소했습니다.
  popd
  pause
  goto :MENU
)
echo.
git add -A
git commit -m "!COMMIT_MSG!"
if errorlevel 1 (
  echo.
  echo [실패] 커밋 중 오류가 발생했습니다.
  popd
  pause
  goto :MENU
)
git push origin main
if errorlevel 1 (
  echo.
  echo [실패] 푸시에 실패했습니다. 먼저 [2] 최신 버전 받기 ^(Pull^)를 실행한 뒤 다시 시도해 주세요.
) else (
  echo.
  echo [완료] GitHub ^(main^)에 성공적으로 커밋 및 푸시되었습니다!
)
popd
pause
goto :MENU

:DO_DEPLOY
echo.
call :REQUIRE_NODE
if errorlevel 1 (
  pause
  goto :MENU
)
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
pushd "!REPO_DIR!"
if not exist "node_modules" (
  echo [진행] node_modules가 없어 npm install을 먼저 실행합니다...
  call npm install
  if errorlevel 1 (
    echo [실패] npm install 중 오류가 발생했습니다.
    popd
    pause
    goto :MENU
  )
)
echo [진행] Cloudflare 배포를 실행합니다...
call npm run deploy
if errorlevel 1 (
  echo.
  echo [실패] 배포 중 오류가 발생했습니다. Wrangler 로그인 상태를 확인하세요.
) else (
  echo.
  echo [완료] Cloudflare 배포가 완료되었습니다!
)
popd
pause
goto :MENU

:DO_OPEN_FOLDER
echo.
call :REQUIRE_REPO
if errorlevel 1 (
  pause
  goto :MENU
)
echo   [1] 저장소 전체 폴더
echo   [2] 레드 원본 이미지 ^(resources\raw\red^)
echo   [3] 블루 원본 이미지 ^(resources\raw\blue^)
echo.
set "FCHOICE="
set /p "FCHOICE=열 폴더를 선택하세요 [1-3]: "
if "!FCHOICE!"=="1" explorer "!REPO_DIR!"
if "!FCHOICE!"=="2" explorer "!REPO_DIR!\resources\raw\red"
if "!FCHOICE!"=="3" explorer "!REPO_DIR!\resources\raw\blue"
goto :MENU
