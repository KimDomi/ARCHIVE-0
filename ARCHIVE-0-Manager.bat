@echo off
setlocal
chcp 65001 >nul 2>&1
title ARCHIVE 0 Manager
echo Starting ARCHIVE 0 Manager...

set "ARCHIVE0_SCRIPT=%~f0"
set "ARCHIVE0_BASE=%~dp0"
set "PS_EXE=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%PS_EXE%" set "PS_EXE=powershell.exe"

"%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -Command "try { $u = New-Object System.Text.UTF8Encoding($false); try { [Console]::InputEncoding = $u; [Console]::OutputEncoding = $u } catch {}; $OutputEncoding = $u; $raw = [IO.File]::ReadAllText($env:ARCHIVE0_SCRIPT, $u); $m = '###POWERSHELL_' + 'START###'; $i = $raw.IndexOf($m); if ($i -lt 0) { throw 'Script marker not found' }; & ([ScriptBlock]::Create($raw.Substring($i + $m.Length))) } catch { Write-Host ''; Write-Host ('[ERROR] ' + $_.Exception.Message) -ForegroundColor Red; exit 1 }"
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" (
  echo.
  echo [ERROR] ARCHIVE 0 Manager exited with code %RC%.
  pause
)
exit /b %RC%

###POWERSHELL_START###
$ErrorActionPreference = 'Continue'
$RepoUrl = 'https://github.com/KimDomi/ARCHIVE-0.git'

$BaseDir = ($env:ARCHIVE0_BASE + '').TrimEnd('\', '/')
if ($BaseDir -match '^[A-Za-z]:$') { $BaseDir = "$BaseDir\" }
if (-not $BaseDir) { $BaseDir = (Get-Location).Path }

try { $Host.UI.RawUI.WindowTitle = 'ARCHIVE 0 로컬 작업 매니저' } catch {}

function Pause-Menu {
  Write-Host ''
  [void](Read-Host '계속하려면 Enter를 누르세요')
}

function Get-NpmCommand {
  if (Get-Command 'npm.cmd' -ErrorAction SilentlyContinue) { return 'npm.cmd' }
  return 'npm'
}

function Detect-Repo {
  if (Test-Path -LiteralPath (Join-Path $BaseDir '.git')) {
    return $BaseDir
  }
  $sub = Join-Path $BaseDir 'ARCHIVE-0'
  if (Test-Path -LiteralPath (Join-Path $sub '.git')) {
    return $sub
  }
  return $null
}

function Require-Git {
  if (-not (Get-Command 'git' -ErrorAction SilentlyContinue)) {
    Write-Host ''
    Write-Host '[오류] Git이 설치되어 있지 않거나 PATH에 없습니다.' -ForegroundColor Red
    Write-Host '       https://git-scm.com/download/win 에서 Git을 설치해 주세요.'
    return $false
  }
  return $true
}

function Require-Node {
  if (-not (Get-Command 'npm' -ErrorAction SilentlyContinue) -and -not (Get-Command 'npm.cmd' -ErrorAction SilentlyContinue)) {
    Write-Host ''
    Write-Host '[오류] Node.js (npm)가 설치되어 있지 않거나 PATH에 없습니다.' -ForegroundColor Red
    Write-Host '       https://nodejs.org 에서 Node.js (22 LTS 권장)를 설치해 주세요.'
    return $false
  }
  return $true
}

function Require-Repo([string]$RepoDir) {
  if (-not $RepoDir) {
    Write-Host ''
    Write-Host '[안내] 아직 ARCHIVE-0 저장소가 다운로드되지 않았습니다.' -ForegroundColor Yellow
    Write-Host '       먼저 [1] 저장소 다운로드 (Clone)를 실행해 주세요.'
    return $false
  }
  return $true
}

function Run-MenuLoop {
  while ($true) {
    try { Clear-Host } catch {}
    $repoDir = Detect-Repo
    Write-Host '============================================================'
    Write-Host '  ARCHIVE 0 로컬 작업 매니저'
    Write-Host '============================================================'
    Write-Host "  실행 위치 : $BaseDir"
    if ($repoDir) {
      Write-Host "  저장소    : $repoDir  [연결됨]"
    } else {
      Write-Host '  저장소    : 아직 없음 (1번으로 다운로드하세요)'
    }
    Write-Host '------------------------------------------------------------'
    Write-Host '  [1] 저장소 다운로드 (Clone)  - 현재 폴더 아래 ARCHIVE-0 생성'
    Write-Host '  [2] 최신 버전 받기 (Pull)   - GitHub 최신 변경사항 반영'
    Write-Host '  [3] 이미지 반영 + 전체 검증  - media > build-data > version-assets > check'
    Write-Host '  [4] 데이터 빌드 + 일반 검증  - build-data > version-assets > check'
    Write-Host '  [5] 로컬 미리보기 서버       - http://localhost:8080 열기'
    Write-Host '  [6] 현재 변경 상태 확인      - git status + 최근 커밋 5개'
    Write-Host '  [7] 커밋 및 푸시             - add > commit > push (main)'
    Write-Host '  [8] Cloudflare 배포          - npm run deploy'
    Write-Host '  [9] 폴더 탐색기 열기         - 저장소 / red / blue 원본 폴더'
    Write-Host '  [0] 종료'
    Write-Host '============================================================'
    Write-Host ''

    $choice = (Read-Host '원하는 작업 번호를 입력하세요 [0-9]').Trim()

    switch ($choice) {
      '1' {
        Write-Host ''
        if (-not (Require-Git)) { Pause-Menu; break }
        if ($repoDir) {
          Write-Host "[안내] 이미 저장소가 존재합니다: $repoDir" -ForegroundColor Yellow
          Write-Host '       최신 내용을 받으려면 [2] 최신 버전 받기 (Pull)를 사용하세요.'
          Pause-Menu; break
        }
        $targetDir = Join-Path $BaseDir 'ARCHIVE-0'
        if (Test-Path -LiteralPath $targetDir) {
          Write-Host "[오류] `"$targetDir`" 폴더가 이미 존재하지만 Git 저장소가 아닙니다." -ForegroundColor Red
          Write-Host '       폴더 이름을 바꾸거나 비운 뒤 다시 시도해 주세요.'
          Pause-Menu; break
        }
        Write-Host '[진행] 저장소를 다운로드합니다...'
        Write-Host "       대상: $targetDir"
        Write-Host ''
        & git clone $RepoUrl $targetDir
        if ($LASTEXITCODE -ne 0) {
          Write-Host ''
          Write-Host '[실패] 저장소 다운로드 중 오류가 발생했습니다. 네트워크 또는 GitHub 로그인 상태를 확인해 주세요.' -ForegroundColor Red
        } else {
          Write-Host ''
          Write-Host '[완료] ARCHIVE-0 저장소 다운로드가 완료되었습니다!' -ForegroundColor Green
        }
        Pause-Menu
        break
      }
      '2' {
        Write-Host ''
        if (-not (Require-Git) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        Push-Location -LiteralPath $repoDir
        try {
          Write-Host '[진행] GitHub 원격 저장소에서 최신 버전을 가져옵니다...'
          Write-Host ''
          & git pull --rebase --autostash origin main
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 최신화 중 충돌 또는 오류가 발생했습니다.' -ForegroundColor Red
            Write-Host '       충돌을 취소하려면 저장소 폴더에서 "git rebase --abort" 를 실행하세요.'
          } else {
            Write-Host ''
            Write-Host '[완료] 로컬 저장소가 최신 상태로 동기화되었습니다.' -ForegroundColor Green
          }
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '3' {
        Write-Host ''
        if (-not (Require-Node) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        $npm = Get-NpmCommand
        Push-Location -LiteralPath $repoDir
        try {
          Write-Host '[안내] resources\raw\red 또는 blue 원본 이미지를 변환하고 전체 테스트를 실행합니다.'
          Write-Host '       (Python 3 + Pillow가 필요합니다.)'
          Write-Host ''
          Write-Host '[1/4] npm run media 실행 중...'
          & $npm run media
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 이미지 변환(npm run media)에 실패했습니다. Python 3 및 Pillow 설치 여부를 확인하세요.' -ForegroundColor Red
            Pause-Menu; break
          }
          Write-Host ''
          Write-Host '[2/4] npm run build-data 실행 중...'
          & $npm run build-data
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 데이터 분할 빌드(npm run build-data)에 실패했습니다.' -ForegroundColor Red
            Pause-Menu; break
          }
          Write-Host ''
          Write-Host '[3/4] npm run version-assets 실행 중...'
          & $npm run version-assets
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 에셋 버전 갱신에 실패했습니다.' -ForegroundColor Red
            Pause-Menu; break
          }
          Write-Host ''
          Write-Host '[4/4] npm run check 실행 중...'
          & $npm run check
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 구문 검사 또는 단위 테스트에서 오류가 발견되었습니다.' -ForegroundColor Red
          } else {
            Write-Host ''
            Write-Host '[완료] 이미지 변환, 데이터 빌드, 에셋 해시 갱신, 전체 테스트를 모두 통과했습니다!' -ForegroundColor Green
          }
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '4' {
        Write-Host ''
        if (-not (Require-Node) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        $npm = Get-NpmCommand
        Push-Location -LiteralPath $repoDir
        try {
          Write-Host '[1/3] npm run build-data 실행 중...'
          & $npm run build-data
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 데이터 분할 빌드(npm run build-data)에 실패했습니다.' -ForegroundColor Red
            Pause-Menu; break
          }
          Write-Host ''
          Write-Host '[2/3] npm run version-assets 실행 중...'
          & $npm run version-assets
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 에셋 버전 갱신에 실패했습니다.' -ForegroundColor Red
            Pause-Menu; break
          }
          Write-Host ''
          Write-Host '[3/3] npm run check 실행 중...'
          & $npm run check
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 구문 검사 또는 단위 테스트에서 오류가 발견되었습니다.' -ForegroundColor Red
          } else {
            Write-Host ''
            Write-Host '[완료] 데이터 빌드, 에셋 해시 갱신 및 전체 테스트를 모두 통과했습니다!' -ForegroundColor Green
          }
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '5' {
        Write-Host ''
        if (-not (Require-Node) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        Write-Host '[진행] 새 창에서 로컬 미리보기 서버를 시작하고 브라우저를 엽니다: http://localhost:8080'
        Write-Host '       서버를 끄려면 새로 열린 서버 창을 닫거나 Ctrl+C를 누르세요.'
        Start-Process -FilePath 'cmd.exe' -WorkingDirectory $repoDir -ArgumentList '/k title ARCHIVE 0 Server && npm run dev'
        Start-Sleep -Milliseconds 700
        Start-Process 'http://localhost:8080'
        Pause-Menu
        break
      }
      '6' {
        Write-Host ''
        if (-not (Require-Git) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        Push-Location -LiteralPath $repoDir
        try {
          Write-Host '=== 현재 브랜치 및 변경 파일 ==='
          & git status -sb
          Write-Host ''
          Write-Host '=== 최근 커밋 5개 ==='
          & git log -n 5 --oneline
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '7' {
        Write-Host ''
        if (-not (Require-Git) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        Push-Location -LiteralPath $repoDir
        try {
          Write-Host '=== 변경된 파일 목록 ==='
          & git status -s
          Write-Host ''
          $changes = & git status --porcelain
          if (-not $changes) {
            Write-Host '[안내] 커밋할 변경 사항이 없습니다.' -ForegroundColor Yellow
            Pause-Menu; break
          }
          $commitMsg = Read-Host '커밋 메시지를 입력하세요 (그냥 엔터 시 자동 생성)'
          if ([string]::IsNullOrWhiteSpace($commitMsg)) {
            $nowTs = Get-Date -Format 'yyyy-MM-dd HH:mm'
            $commitMsg = "Update ARCHIVE 0 ($nowTs)"
          }
          $commitMsg = $commitMsg.Trim()
          Write-Host ''
          Write-Host "  커밋 메시지: $commitMsg"
          $confirm = (Read-Host '이 내용으로 커밋 및 푸시할까요? [Y/N]').Trim()
          if ($confirm.ToUpperInvariant() -ne 'Y') {
            Write-Host '[취소] 커밋 및 푸시를 취소했습니다.' -ForegroundColor Yellow
            Pause-Menu; break
          }
          Write-Host ''
          & git add -A
          & git commit -m $commitMsg
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 커밋 중 오류가 발생했습니다.' -ForegroundColor Red
            Pause-Menu; break
          }
          & git push origin main
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 푸시에 실패했습니다. 먼저 [2] 최신 버전 받기 (Pull)를 실행한 뒤 다시 시도해 주세요.' -ForegroundColor Red
          } else {
            Write-Host ''
            Write-Host '[완료] GitHub (main)에 성공적으로 커밋 및 푸시되었습니다!' -ForegroundColor Green
            Write-Host '       (Cloudflare Pages 자동 배포가 연결되어 있으면 잠시 후 반영됩니다.)'
          }
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '8' {
        Write-Host ''
        if (-not (Require-Node) -or -not (Require-Repo $repoDir)) { Pause-Menu; break }
        $npm = Get-NpmCommand
        Push-Location -LiteralPath $repoDir
        try {
          if (-not (Test-Path -LiteralPath 'node_modules')) {
            Write-Host '[진행] node_modules가 없어 npm install을 먼저 실행합니다...'
            & $npm install
            if ($LASTEXITCODE -ne 0) {
              Write-Host '[실패] npm install 중 오류가 발생했습니다.' -ForegroundColor Red
              Pause-Menu; break
            }
          }
          Write-Host '[진행] Cloudflare 배포를 실행합니다...'
          & $npm run deploy
          if ($LASTEXITCODE -ne 0) {
            Write-Host ''
            Write-Host '[실패] 배포 중 오류가 발생했습니다. Wrangler 로그인 상태를 확인하세요.' -ForegroundColor Red
          } else {
            Write-Host ''
            Write-Host '[완료] Cloudflare 배포가 완료되었습니다!' -ForegroundColor Green
          }
        } finally {
          Pop-Location
        }
        Pause-Menu
        break
      }
      '9' {
        Write-Host ''
        if (-not (Require-Repo $repoDir)) { Pause-Menu; break }
        Write-Host '  [1] 저장소 전체 폴더'
        Write-Host '  [2] 레드 원본 이미지 (resources\raw\red)'
        Write-Host '  [3] 블루 원본 이미지 (resources\raw\blue)'
        Write-Host ''
        $fchoice = (Read-Host '열 폴더를 선택하세요 [1-3]').Trim()
        $targetFolder = switch ($fchoice) {
          '1' { $repoDir }
          '2' { Join-Path $repoDir 'resources\raw\red' }
          '3' { Join-Path $repoDir 'resources\raw\blue' }
          default { $null }
        }
        if ($targetFolder -and (Test-Path -LiteralPath $targetFolder)) {
          Start-Process -FilePath 'explorer.exe' -ArgumentList "`"$targetFolder`""
        } elseif ($targetFolder) {
          Write-Host "[안내] 폴더가 존재하지 않습니다: $targetFolder" -ForegroundColor Yellow
          Pause-Menu
        }
        break
      }
      '0' {
        return
      }
      default {
        Write-Host ''
        Write-Host '[안내] 0~9 사이의 번호를 입력해 주세요.' -ForegroundColor Yellow
        Pause-Menu
        break
      }
    }
  }
}

try {
  Run-MenuLoop
} catch {
  Write-Host ''
  Write-Host "[오류] $($_.Exception.Message)" -ForegroundColor Red
  Pause-Menu
  exit 1
}
