---
type: Playbook
title: Herdr TUI 전환
description: 이전 dotfiles가 설치한 Herdr TUI를 찾아 Core와 Desktop 설치 후 정리한다.
generated: { by: codex/gpt-6, at: 2026-12-13T18:59:57+09:00 }
---

# Herdr TUI 전환

`INSTALL.md`에서 호출하거나 설치 스크립트를 직접 실행한 뒤 이 문서만 수행한다. 구버전 설치 기록이 없어도 확인한다. 이미 정리한 항목은 건너뛴다. 조사와 정리 결과는 경로별로 보고한다.

## 조사

1. Windows는 `Get-Command herdr -All`, macOS와 Linux는 `type -a herdr`로 경로를 찾는다. macOS에서는 `brew list --formula --versions herdr`도 확인한다. 아래 표의 위치와 `~/.agents/.skill-lock.json`의 `skills.herdr`도 확인한다. 해당 항목이 없으면 끝낸다.
2. 실행 파일 경로와 `herdr --version`으로 구 TUI인지 확인한다. 같은 이름의 별칭, 출처가 다른 패키지, 사용자가 따로 설치한 경로는 그대로 두고 보고한다. dotfiles가 배포한 설정이나 `herdrdev/herdr` skill 등 설치 근거를 확인한다. 불분명하면 사용자에게 묻는다.
3. 구 TUI의 `config.toml`을 이전 커밋과 비교한다. 예를 들어 `git show a72e8ac:config/herdr/config.windows.toml`로 Windows 원본을, `git show a72e8ac:config/herdr/config.toml`로 Unix 원본을 확인한다. Windows의 Git Bash와 PowerShell 단축키는 새 install이 배포하고 에이전트 우선순위 정렬은 Desktop 기본값이다. 추가 설정, 플러그인, 세션 기록 등 개인 데이터는 보존하고 옮기거나 지우기 전에 사용자에게 묻는다.

## 전환

1. install이 성공한 뒤 새 PATH에서 `herdr-core --version`과 `hc --version`이 같은 버전인지 확인한다. Intel Mac을 제외하면 `herdr-app --version`도 확인한다. `~/.agents/skills/herdr-core/SKILL.md`를 확인한다. 실패하면 정리를 보류한다.
2. 구 TUI에서 실행 중인 셸과 에이전트는 Core로 이어지지 않는다. `HERDR_ENV=1`이거나 구 서버나 클라이언트가 실행 중이면 정리를 보류한다. 사용자가 작업을 끝내고 서버 종료를 승인한 경우에만 외부 셸에서 `herdr server stop`을 실행하고 종료를 확인한다. `hc`와 `herdr-app`은 종료하지 않는다.
3. 구 바이너리가 없으면 남은 연동을 보고하고 다음 단계로 넘어간다. 구 바이너리를 지우기 전에 `herdr integration status`로 설치된 연동만 찾는다. 각 대상에 `herdr integration uninstall <대상>`을 실행하고 다시 확인한다. 다른 hook이나 설정 파일 전체를 지우지 않는다. 명령을 지원하지 않거나 실패하면 해당 설치본을 남기고 보고한다.
4. lock 파일에서 `herdr`의 출처가 `herdrdev/herdr`이면 `npx -y skills remove herdr --global --yes`로 그 skill만 제거한다. 출처가 다르면 남긴다.
5. 아래에서 확인한 구 설치본만 정리한다. 링크는 대상 경로를 확인하고 링크 자체만 끊는다. 경로에 예상하지 못한 파일이 있으면 보류한다.

| 설치 경로 | 처리 |
|---|---|
| Windows 공식 설치기 | `%LOCALAPPDATA%\Programs\Herdr\bin`과 `%USERPROFILE%\.herdr\packages\standalone\current`가 확인한 `standalone\releases` 아래 구 버전 폴더를 가리키면 junction만 제거한다. 사용자 PATH에서 확인한 `bin` 경로나 해당 버전 경로만 빼고 다른 항목과 변수 표기는 유지한다. 해당 `standalone`의 구 패키지와 예전 `bin`의 `herdr.exe`만 제거하고 빈 폴더를 정리한다. `.herdr` 전체는 지우지 않는다. |
| macOS Homebrew | 설치된 formula가 맞으면 `brew uninstall --formula herdr`를 실행한다. |
| macOS, Linux 공식 설치기 | `~/.local/bin/herdr`가 구 TUI이면 그 파일만 제거한다. Homebrew 설치본과 함께 있으면 각각 확인한다. |
| 구 설정과 캐시 | Windows는 `%APPDATA%\herdr`와 `%LOCALAPPDATA%\herdr`, Unix는 `~/.config/herdr`와 `~/.cache/herdr`에서 dotfiles가 배포한 그대로인 설정과 구 캐시만 정리한다. |

새 셸에서 구 명령, 연동, skill이 남았는지 확인하고 새 명령의 버전을 다시 확인한다. `herdr-core`, `herdr-app`, `hc`, `~/.herdr/worktrees`와 Desktop의 `tui-prefix` mod는 유지한다. 정리 결과와 남은 항목을 보고한다.
