<!-- source-sha256: 9ff0059ca52753f8c6da58862fe71b8b8814cc68bd4053238ee621260e70589a -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCOF" width="100%"></p>

# aGoldenCOF

내 Windows PC에서 Cry of Fear 협동 플레이를 호스트합니다. 맵을 고르고, 게임을 시작하고, 치트를 켜거나 끄고, 버튼 하나로 모든 원본 파일을 되돌릴 수 있습니다.

무료이며 오픈소스입니다. 다운로드 파일은 이 저장소의 코드로 GitHub에서 빌드되며, 직접 확인할 수 있습니다([직접 확인하기](#checking-it-yourself) 참조).

**Cry of Fear는 Team Psykskallar가 만들었습니다.** 이 앱은 팬이 만든 도구입니다. 제작팀이 만든 것이 아니고 제작팀과 관련도 없으며, 게임 파일은 하나도 들어 있지 않습니다. Cry of Fear는 [Steam](https://store.steampowered.com/app/223710/Cry_of_Fear/)에서 무료로 받을 수 있습니다.

> [!WARNING]
> **치트는 내 게임 사본의 파일을 변경합니다.** 각 원본은 먼저 복사되고 확인되며, **원본 파일 복원**을 누르면 모두 되돌아갑니다. 앱은 항상 `-insecure`로 게임을 시작하므로 Valve Anti-Cheat로 보호되는 서버에는 참가할 수 없습니다. 변경된 파일로 보호된 서버에 참가하지 마세요. 먼저 원본을 복원하세요.

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

영어를 제외한 모든 언어는 AI(Claude)로 번역한 다음 원어민이 아닌 스크립트로 검사했습니다. 일부 문장은 약간 어색하게 읽힐 수 있습니다. 수정 제안을 환영합니다(이슈를 열어 주세요).

앱은 기기의 언어가 지원되면 그 언어로, 아니면 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 모든 텍스트는 앱 자체에 들어 있으며(`web/lang/`) 온라인으로 번역되는 것은 없습니다. 맵 이름과 게임 자체의 수치 이름은 영어로 유지됩니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 두뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-coop-dark.png"><img src="docs/screenshots/cof-coop-dark.png" width="420" alt="협동 플레이"></a><br><b>협동 플레이</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-cheats-dark.png"><img src="docs/screenshots/cof-cheats-dark.png" width="420" alt="치트"></a><br><b>치트</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/cof-settings-dark.png"><img src="docs/screenshots/cof-settings-dark.png" width="420" alt="설정"></a><br><b>설정</b></td><td align="center" valign="top"><a href="docs/screenshots/cof-coop-light.png"><img src="docs/screenshots/cof-coop-light.png" width="420" alt="밝은 테마"></a><br><b>밝은 테마</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/cof-join-dark.png"><img src="docs/screenshots/cof-join-dark.png" width="640" alt="참가"></a><br><b>참가</b></td></tr>
</table>

## 기능

- **협동 플레이:** 첫 번째와 두 번째 캠페인의 맵 42개와 검색 상자. **맵 호스트**를 누르면 고른 맵에서 게임이 시작되며, 최대 4명까지 플레이할 수 있습니다.
- **참가:** 친구의 초대 코드를 붙여넣고 **게임 참가**를 누르세요. 게임 파일은 아무것도 바뀌지 않습니다. **마지막 게임에 다시 참가**로 돌아갈 수 있습니다.
- **싱글 플레이:** 게임의 메인 메뉴를 엽니다.
- **치트, 모두 꺼짐:**
  - 무한 스태미나
  - 무한 탄약 및 주사기
  - 더 좋은 시작 무기 (협동 플레이 맵)
  - 시작 대화 건너뛰기 (협동 플레이)
  - 4GB 메모리 설정(게임이 더 많은 메모리를 쓸 수 있게 함)
  - 내가 호스트하는 게임의 콘솔 명령어
- **게임 수치:** 난이도별 속도, 회복량, 무기 피해량, 적 수치. 변경한 값에는 금색 테두리가 생기며, 버튼 하나로 모두 되돌릴 수 있습니다.
- **게임 파일:** 무엇이 변경되었는지 보여 주고 원본을 되돌립니다.
- **나만의 모양:** 밝은 테마, 어두운 테마, AMOLED 테마, 글꼴 크기, 움직임(처음에는 꺼짐), 트레이 옵션.

**모든 것이 꺼진 상태로 시작됩니다.** 처음 열 때 모든 스위치가 꺼져 있으며, 무언가를 켜기 전까지 게임은 아무것도 변경되지 않습니다.

## 친구와 플레이하기

친구가 내 PC에 접속할 방법이 필요합니다. [playit.gg](https://playit.gg) 같은 터널(이 앱의 일부가 아닌 별도 서비스)에서 주소를 받으면 내 IP 주소가 드러나지 않습니다.

1. 내 PC의 27015 포트로 연결되는 UDP 터널을 설정합니다.
2. 앱에서 **설정 → 참가 주소**를 열고, 터널에서 받은 주소와 포트를 입력한 다음 **저장**을 누릅니다. 실수로 내 IP 주소를 공유하지 않도록 IP 주소만은 입력할 수 없습니다.
3. 맵을 고르고 **맵 호스트**를 누릅니다. 맵에 들어갈 때까지 기다립니다.
4. **참가 명령 복사**를 누르고 친구에게 보냅니다. 친구는 그것을 게임 콘솔(~ 키)에 붙여넣습니다. 이 앱이 있는 친구는 초대 코드를 대신 쓸 수 있습니다. **초대 복사**를 눌러 보내면 친구가 **참가**에 붙여넣습니다. 코드에는 참가 주소, 맵, 켜진 치트만 들어 있고 IP 주소는 절대 들어 있지 않습니다.

친구에게도 Cry of Fear가 필요하지만 이 앱은 필요 없습니다. 게임은 `sv_lan 1`로 시작되므로 공개 서버 목록에 나타나지 않습니다.

## 다운로드 및 실행

1. Steam에서 [Cry of Fear](https://store.steampowered.com/app/223710/Cry_of_Fear/)를 설치하고 한 번 실행합니다.
2. [최신 릴리스](https://github.com/SirGoldenTaco/agoldencof-public/releases/latest)에서 **`aGoldenCOF.exe`** 파일을 다운로드합니다.
3. 실행합니다. 설치할 필요가 없습니다.
4. 이 파일은 코드 서명이 되어 있지 않아(매년 비용이 듭니다) Windows에서 *"Windows의 PC 보호"* 메시지가 표시될 수 있습니다. **추가 정보 → 실행**을 클릭하세요. 파일이 정말 이 코드로 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

게임은 Steam을 통해 어느 라이브러리 폴더에서든 찾습니다. 찾지 못하면 **설정 → 게임 폴더**에서 폴더를 선택하세요.

## PC에서 접근하는 항목

| | |
|---|---|
| **읽기** | Steam의 위치(레지스트리 값 하나), Steam의 라이브러리 폴더 목록, 아래에 나열된 게임 파일, `cof.exe`와 `steam.exe`의 실행 여부. |
| **게임에서 변경하는 것** | 켠 항목에 대해서만: `hl.dll`(스태미나, 탄약), `skill.cfg`(게임 수치), 맵 설정 파일 45개(무기), 맵 2개(대화), `cof.exe`(메모리 설정), `autoexec.cfg`와 `listenserver.cfg`(콘솔 명령어). 인식할 수 없는 파일은 건드리지 않습니다. |
| **자체 폴더** | `C:\Users\<you>\aGolden\aGoldenCOF`: `Settings`와, 원본 게임 파일의 사본이 있는 `Originals`. |
| **게임 닫기** | 이미 실행 중일 때 게임을 시작하고 '예'라고 답한 경우에만. |
| **aGoldenHub의 메모** | 실행되는 동안 자체 `Settings` 폴더에서 작은 메모 파일 두 개를 찾습니다: `quit.txt`(닫기)와 `raise.txt`(앞으로 가져오기). 내용은 읽지 않고 파일을 삭제합니다. 온라인으로 전송되는 것은 없습니다. |
| **시작 메뉴 항목** | Windows가 앱의 항목을 만들 수 있습니다. 앱은 시작할 때마다 이 항목이 보관 중인 `.exe`를 여는지 확인합니다. |
| **Windows 변경 사항** | *Windows 시작 시*를 켠 경우에만: 시작프로그램 목록에 항목 하나가 추가되며, 끄면 제거됩니다. |
| **관리자 권한** | 한 가지 예외를 빼고는 요청하지 않습니다. 두 번째 복사본이 관리자 권한으로 열려 있고 **강제 종료**를 선택하면, 앱이 먼저 알린 다음 Windows가 묻습니다. |

## 인터넷으로 전송하는 내용

**스스로 전송하는 것: 없음.** 계정도, 광고도, 분석도, 로그 서버도 없습니다.

- **업데이트 확인:** 이 저장소의 최신 릴리스가 어디 있는지 `github.com`에 묻습니다.
- **업데이트 설치:** `github.com`에서 파일을 다운로드하고 `api.github.com`에서 SHA-256을 읽어, 둘이 일치할 때만 설치합니다. 숨겨진 Windows 명령 프롬프트가 앱이 닫히기를 기다렸다가 `.exe`를 교체하고 다시 엽니다.

*업데이트 확인 버튼을 누르면 즉시 설치*는 처음에 꺼져 있습니다. Steam과 게임에는 자체 연결이 있으며, 이 앱은 이를 제어하지 않습니다.

<a id="checking-it-yourself"></a>

## 직접 확인하기

- **코드:** 앱이 실행하는 모든 것은 `desktop/`과 `web/`에 있습니다. 각 변경의 규칙은 [`desktop/patches.js`](desktop/patches.js)에 있습니다.
- **GitHub에서 빌드:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))로 GitHub Actions가 GitHub 자체의 머신에서 만듭니다.
- **서명된 증빙:** [GitHub CLI](https://cli.github.com)를 사용하여:
  ```
  gh attestation verify aGoldenCOF.exe -R SirGoldenTaco/agoldencof-public
  ```
- **SHA-256 및 VirusTotal:** 모든 릴리스에 파일의 SHA-256과 VirusTotal 검사 링크가 있습니다.
- **직접 빌드하기** (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## 제거하기

1. 게임을 닫습니다. 앱에서 **게임 파일**을 열고 **원본 파일 복원**을 누릅니다.
2. **설정 → 위험 구역 → 제거**를 열고 3번 누릅니다. 앱이 무엇이 삭제되고 무엇이 남는지 보여 주며, '예'라고 답하지 않으면 아무것도 하지 않습니다.

**제거**는 `Originals` 폴더를 남겨 두므로 게임 파일을 잃을 일이 없습니다. 게임을 복원한 다음 `C:\Users\<you>\aGolden\aGoldenCOF`를 직접 삭제하세요. 앱을 먼저 제거했다면 Steam에서 게임 파일을 되돌릴 수 있습니다: 게임 오른쪽 클릭 → 속성 → 설치된 파일 → **게임 파일 무결성 검사**.

**앱 초기화**는 앱의 `Settings` 폴더만 비웁니다.

## 참고 사항

- Windows 10 / 11 (64-bit). Linux 및 Android 버전은 없습니다.
- 협동 플레이에서는 게임이 `god`와 `noclip`을 차단합니다.
- 취미 프로젝트로, 있는 그대로 제공되며 보증이 없습니다.
- 버그를 발견하셨나요? [이슈를 열어 주세요](../../issues/new/choose)(개인 정보는 포함하지 마세요). 보안 문제인가요? [SECURITY.md](.github/SECURITY.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요.

## 라이선스

[MIT](LICENSE). 이 앱의 코드에만 적용되며 Cry of Fear에는 적용되지 않습니다.
