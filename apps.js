/*
  DS 앱 허브 데이터 파일
  새 버전이 나오면 이 파일만 고치면 됩니다.
  1) 해당 앱의 version, date, downloads(주소·크기), news 를 바꾸고
  2) 맨 아래 log 맨 위에 한 줄을 더합니다.
  날짜는 "2026-12-10"처럼 적습니다. 진열 칸 순서는 date 가 최신인 앱부터 저절로 정해집니다.
*/
window.HUB = {
  updated: "2026-12-15",
  github: "https://github.com/leejsool",

  categories: [
    { id: "learn", label: "수업·학습" },
    { id: "media", label: "음악·미디어" },
    { id: "game", label: "게임" },
    { id: "school", label: "학교생활" }
  ],

  apps: [
    {
      id: "dsmuse", order: 1, name: "DSmuse", cat: "media",
      devices: ["windows", "android"], version: "1.1.6", date: "2026-12-11", since: "2026-12-05",
      color: "#f29a7e", ink: "#3d150a", shape: "bag", icon: "assets/icons/dsmuse.png",
      tagline: "음원을 악기별로 나누고, 악보와 코드로 바꿔 연주하는 음악 앱",
      desc: "노래 파일을 악기별로 분리하고, 음정과 박자를 따내 악보로 만들어요. 코드를 따고 코드나 악보를 연주해 들을 수 있고, 직접 연주한 소리를 녹음하면 바로 악보로 옮겨 줘요. 분석은 모두 기기 안에서 해요.",
      features: [
        "음원을 보컬·드럼·베이스·기타·피아노 등 악기별로 분리",
        "노래 채보와 악기별 채보로 악보 만들기",
        "코드 따기, 코드 악보와 여러 가지 코드 연주 방식",
        "악보와 코드를 실제에 가까운 피아노 소리로 재생, 잔향 켜고 끄기",
        "연주를 녹음하면 실시간으로 악보에 옮기기",
        "악보 편집과 내보내기, 악보 이미지 읽기와 확대해 보기"
      ],
      downloads: [
        { dev: "windows", label: "Windows 설치 파일", size: "88MB", note: "Windows 10·11 64비트", url: "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-windows-setup.exe" },
        { dev: "android", label: "Android용 APK", size: "137MB", note: "대부분의 휴대폰·태블릿", url: "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm64.apk" },
        { dev: "android", label: "Android 32비트용 APK", size: "123MB", note: "오래된 기기", url: "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm.apk" }
      ],
      releases: "https://github.com/leejsool/DSmuse-releases/releases",
      install: [
        { title: "Windows 10·11 (64비트)", steps: [
          "'Windows 설치 파일'을 받아 실행해요. 관리자 권한은 필요 없어요.",
          "'Windows의 PC 보호' 창이 뜨면 '추가 정보' → '실행'을 눌러요."
        ] },
        { title: "Android 휴대폰·태블릿", steps: [
          "대부분은 'Android용 APK'를 받아요. 설치가 안 되는 오래된 기기만 '32비트용'을 받아요.",
          "APK를 열고 '이 출처의 앱 설치'를 허용한 뒤 설치해요."
        ] }
      ],
      usage: [
        { steps: [
          "처음에는 홈의 '모델 관리'에서 쓰려는 기능의 모델을 받아요.",
          "노래 파일을 불러오거나 마이크로 연주를 녹음해요.",
          "악기별로 나누고 채보하면 피아노 롤과 악보가 만들어져요.",
          "악보를 고치고, 코드나 악보를 재생하거나 내보내요."
        ] }
      ],
      notes: [
        "비상업 용도로만 쓰세요. 음원 분리 모델(CC BY-NC 4.0)과 악보 읽기 모델은 상업적으로 쓸 수 없어요.",
        "새 버전은 앱이 알려 줘요. 설정 → 업데이트 확인으로 직접 확인해도 되고, 프로젝트와 설정은 그대로 남아요."
      ],
      info: [["버전", "1.1.6"], ["업데이트", "2026.12.11"], ["기기", "Windows 10·11, Android"], ["파일 크기", "88MB, APK 137MB"], ["이용 조건", "비상업 용도"]],
      news: { title: "피아노 소리가 실제 피아노에 가까워졌어요", points: [
        "새 피아노 음색: 길게 누른 음이 같은 소리를 되풀이하지 않고 자연스럽게 잦아들어요",
        "악보 재생·건반·소리 내보내기에 방 울림(잔향)을 더했어요. 설정 → 소리 → 잔향에서 끌 수 있어요",
        "악보 이미지를 확대·축소하고 끌어서 볼 수 있어요. 악보 읽기로 읽은 코드가 코드 화면에도 나와요",
        "새 피아노 소리 때문에 설치 파일이 Windows 약 26MB, Android 약 41MB 커졌어요"
      ] }
    },
    {
      id: "ytdl", order: 2, name: "YTDL", cat: "media",
      devices: ["windows", "android"], version: "1.0.3", date: "2026-12-15", since: "2026-11-16",
      color: "#6f52d9", ink: "#ffffff", shape: "bag", icon: "assets/icons/ytdl.png",
      tagline: "유튜브를 광고 없이 보고, 원하는 부분만 잘라 받는 앱",
      desc: "앱 안에서 유튜브 영상을 광고 없이 재생해요. 마음에 드는 영상은 음원(MP3·M4A·OPUS)이나 영상(MP4)으로 받아요. 받기 전에 필요한 구간만 고를 수 있고, 받은 뒤에도 음량을 키우거나 앞뒤를 잘라 새 파일로 저장해요.",
      features: [
        "유튜브 영상을 광고 없이 재생, 전체 화면과 화질 바꾸기",
        "추천·구독·즐겨찾기·재생목록·나중에 볼 영상, 기록은 기기에만 저장",
        "앱 안에서 유튜브 검색, 로그인이나 API 키가 필요 없어요",
        "받기 전에 원하는 구간만 고르고 미리 듣기",
        "화질과 형식마다 예상 용량 표시",
        "음량 조절: 직접(-30~+20dB) 또는 자동으로 키우기",
        "음원 편집·영상 편집 탭에서 다시 잘라 새 파일로 저장, 원본은 그대로",
        "Android: 유튜브 앱 '공유' → YTDL로 링크 보내기"
      ],
      downloads: [
        { dev: "windows", label: "Windows 설치 파일", size: "11MB", note: "Windows 10·11 64비트", url: "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-setup.exe" },
        { dev: "windows", label: "Windows zip", size: "13MB", note: "설치 없이 쓰기", url: "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-x64.zip" },
        { dev: "android", label: "Android용 APK", size: "81MB", note: "Android 10 이상, 64비트", url: "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-android-arm64.apk" }
      ],
      releases: "https://github.com/leejsool/YTDL/releases",
      install: [
        { title: "Windows 10·11 (64비트)", steps: [
          "'Windows 설치 파일'을 받아 실행해요. 관리자 권한은 필요 없어요.",
          "'Windows의 PC 보호' 창이 뜨면 '추가 정보' → '실행'을 눌러요.",
          "첫 실행 때 yt-dlp와 ffmpeg를 저절로 내려받아요. 인터넷이 연결돼 있어야 해요."
        ] },
        { title: "Android 10 이상", steps: [
          "'Android용 APK'를 받아 열어요.",
          "'이 출처의 앱 설치'를 허용하고 설치해요."
        ] }
      ],
      usage: [
        { steps: [
          "보기만 할 때는 재생 탭에서 검색하거나 링크를 넣고 영상을 골라요. 광고 없이 바로 재생돼요.",
          "받을 때는 다운로드 탭에 유튜브 링크나 검색어를 넣어요. 링크를 복사해 두고 앱을 열면 저절로 읽어요.",
          "음원 또는 영상과 화질을 골라요. 단추마다 예상 용량이 보여요.",
          "필요하면 구간을 켜서 원하는 부분만, 음량도 정한 뒤 받아요.",
          "받은 파일은 음원 편집·영상 편집 탭에서 다시 잘라 새 파일로 저장해요."
        ] }
      ],
      notes: [
        "저장 위치: Windows는 옵션 탭에서 고른 폴더, Android는 Music/YTDL(음원)과 Movies/YTDL(영상)이에요.",
        "새 버전은 옵션 → 앱 정보 → 업데이트 확인에서 받아요. 설치 없이 쓰는 zip판은 새 zip을 받아요.",
        "저작권이 있는 영상은 수업과 개인 학습 범위에서만 쓰세요."
      ],
      info: [["버전", "1.0.3"], ["업데이트", "2026.12.15"], ["기기", "Windows 10·11, Android 10 이상"], ["파일 크기", "11MB, APK 81MB"], ["값", "무료"]],
      news: { title: "링크를 복사하고 앱을 열면 바로 보여요", points: [
        "복사하거나 공유한 링크를 읽어 제목·썸네일·길이를 먼저 보여 줘요",
        "정보를 불러오는 동안에도 형식·화질과 구간을 고를 수 있어요",
        "같은 영상은 짧은 링크·쇼츠 링크로 열어도 다시 조회하지 않아요(앱을 켜 둔 30분 안)",
        "Windows에서 다음 영상을 조회할 때 기다리는 시간을 줄였어요"
      ] }
    },
    {
      id: "dsdorm", order: 3, name: "dsdorm", cat: "school",
      devices: ["web"], version: "", date: "2026-12-07",
      color: "#e6eff5", ink: "#0b4f78", shape: "can", icon: "",
      tagline: "점호부터 방배정까지, 기숙사 일을 한곳에서",
      desc: "기숙사 선생님과 학생이 쓰는 관리 페이지예요. 점호, 명렬과 방배정, 외박, 상벌점을 한곳에서 보고 처리해요. 학교 계정으로 로그인해야 열려요.",
      features: [
        "점호하기: 화살표로 날짜를 앞뒤로 옮기기",
        "명렬·방배정, 학년별·신입생 일괄 방배정(엑셀 양식)",
        "외박 설정과 퇴사 처리",
        "학생 정보 창에서 벌점내역 보기",
        "신입생 수험번호 일괄 등록과 학번 일괄 부여",
        "역할별 화면, 사감일지 인쇄"
      ],
      downloads: [
        { dev: "web", label: "dsdorm 열기", size: "", note: "학교 계정 로그인", url: "https://dsdorm-school.gcds4.chatgpt.site" }
      ],
      install: [
        { title: "설치 없이 바로", steps: [
          "'dsdorm 열기'를 누르거나 주소를 브라우저에 입력해요.",
          "학교에서 받은 계정으로 로그인해요. 같은 기기에서는 30일 동안 로그인이 유지돼요."
        ] }
      ],
      usage: [
        { steps: [
          "로그인하면 내 역할에 맞는 화면이 열려요.",
          "점호하기에서 날짜를 고르고 학생별로 점호해요.",
          "명렬·방배정에서 학생을 누르면 호실 이동, 외박, 벌점내역을 볼 수 있어요."
        ] }
      ],
      notes: [
        "학교 구성원 전용이에요. 계정이 없으면 기숙사 담당 선생님께 문의하세요."
      ],
      info: [["종류", "웹 (설치 없음)"], ["업데이트", "2026.12.07"], ["기기", "PC, 태블릿, 휴대폰"], ["계정", "학교 계정 필요"]],
      news: { title: "점호 날짜를 화살표로 옮겨요", points: [
        "점호하기 화면에 날짜를 앞뒤로 옮기는 화살표가 생겼어요",
        "학생 정보 창에서 벌점내역을 최신 날짜순으로 볼 수 있어요",
        "전교생 목록에서 현재 기숙사생 정보를 바로 열 수 있어요"
      ] }
    },
    {
      id: "dsnote", order: 4, name: "DSnote", cat: "learn",
      devices: ["android"], version: "1.2.3", date: "2026-12-11",
      color: "#173c49", ink: "#ffffff", shape: "bag", icon: "assets/icons/dsnote.png",
      tagline: "전자칠판과 태블릿에서 쓰는 필기 앱, 휴대폰에서는 문서 뷰어로",
      desc: "한글(HWP), 워드, PPT, PDF 파일을 PDF로 바꿔 열고 그 위에 바로 필기해요. 수업 자료를 전자칠판에 띄워 쓰고, 태블릿으로 메모하고, 휴대폰으로는 가볍게 넘겨 보기 좋아요.",
      features: [
        "한글·워드·PPT·PDF 파일을 PDF로 바꿔 열기",
        "펜·형광펜·지우개 필기, 긁어서 지우기, 도형 반듯하게 맞추기",
        "어디든 옮겨 두는 플로팅 툴바, 실행 취소 단추",
        "나눠 보기와 탭으로 여러 문서를 함께 보기",
        "스크랩 메뉴",
        "업데이트 자동 확인(일주일에 한 번)"
      ],
      downloads: [
        { dev: "android", label: "Android용 APK", size: "66MB", note: "Android 10 이상, 항상 최신", url: "https://github.com/leejsool/DSviewer/releases/latest/download/DSnote.apk" }
      ],
      releases: "https://github.com/leejsool/DSviewer/releases",
      install: [
        { title: "Android 전자칠판·태블릿·휴대폰", steps: [
          "'Android용 APK'를 눌러 DSnote.apk를 받아요.",
          "받은 파일을 열고 '이 출처의 앱 설치'를 허용해요.",
          "설치를 누르면 끝이에요. 1.0.1~1.2.2를 쓰던 기기는 그대로 덮어 설치돼요."
        ] }
      ],
      usage: [
        { steps: [
          "앱에서 볼 파일(한글·워드·PPT·PDF)을 고르면 PDF로 바뀌어 열려요.",
          "플로팅 툴바에서 펜·형광펜·지우개를 골라 필기해요. 툴바는 손잡이를 끌어 옮겨요.",
          "툴바 단추는 손잡이 ▸ 옵션에서 넣고 빼요. 끄려면 옵션 ▸ 툴바 끄기.",
          "새 버전은 ⋮ 메뉴 ▸ 앱 정보 · 업데이트에서 확인해요."
        ] }
      ],
      notes: [
        "1.0.0이나 0.3.0 이전 버전은 서명이 달라 덮어 설치가 안 돼요. 앱을 먼저 지우고 설치하세요. 문서는 남지만 최근 파일·즐겨찾기·설정은 사라져요.",
        "업데이트 확인은 GitHub의 최신 버전 정보만 읽어요. 문서나 개인 정보는 보내지 않아요."
      ],
      info: [["버전", "1.2.3"], ["업데이트", "2026.12.11"], ["기기", "Android 전자칠판·태블릿·휴대폰"], ["필요 사양", "Android 10 이상"], ["파일 크기", "66MB"]],
      news: { title: "아래 툴바에도 실행 취소가 생겼어요", points: [
        "아래(도구) 툴바 맨 앞에 실행 취소 단추가 생겼어요. 옵션 ▸ 하단 툴바에서 숨길 수 있어요",
        "꾹 눌러 그린 직사각형이 12° 안으로 기울면 가로·세로로 반듯하게 맞춰요",
        "점을 비벼 찍거나 이어 찍을 때 긁어서 지우기로 잘못 알아 필기가 지워지던 문제를 고쳤어요"
      ] }
    },
    {
      id: "tabgame", order: 5, name: "TabGame", cat: "game",
      devices: ["android"], version: "1.10.4", date: "2026-11-14",
      color: "#d4463a", ink: "#ffffff", shape: "bag", icon: "assets/icons/tabgame.png",
      tagline: "태블릿과 휴대폰으로 혼자 또는 같이 하는 미니게임 모음",
      desc: "스도쿠·솔리테어 같은 혼자 놀기부터 루미큐브·다빈치 코드 같은 함께 놀기까지 한 앱에 담았어요. 같은 Wi‑Fi에 연결된 기기끼리는 인터넷 없이 겨룰 수 있어요.",
      features: [
        "혼자 놀기: 스도쿠, 프리셀, 솔리테어, 지뢰찾기, 직소퍼즐, 겟 컬러, 도트 캐논",
        "함께 놀기: 루미큐브, 다빈치 코드, 쿼리도, 궁극 틱택토, 고블렛 고블러스, 지렁이의 모험",
        "주사위 게임 야추, 교과와 이어지는 콩나물·민들레·예언",
        "CPU 상대 3단계, 같은 Wi‑Fi로 2~4명 대결",
        "게임마다 튜토리얼과 기록 보드",
        "즐겨찾기와 게임 카드 순서 바꾸기"
      ],
      downloads: [
        { dev: "android", label: "Android용 APK", size: "110MB", note: "이 파일 하나면 돼요", url: "https://github.com/leejsool/TabGame/releases/download/v1.10.4/app-release.apk" }
      ],
      releases: "https://github.com/leejsool/TabGame/releases",
      install: [
        { title: "Android 태블릿·휴대폰", steps: [
          "'Android용 APK'를 받아요.",
          "APK를 열고 '이 출처의 앱 설치'를 허용한 뒤 설치해요.",
          "새 버전이 나오면 같은 방법으로 받아 덮어 설치해요."
        ] }
      ],
      usage: [
        { title: "혼자 하기", steps: [
          "첫 화면에서 게임 카드를 누르면 바로 들어가요. 하는 방식은 첫 화면 맨 위에서 바꿔요.",
          "처음 여는 게임은 튜토리얼이 한 번 떠요. 나중에 '튜토리얼 보기'로 다시 볼 수 있어요.",
          "카드의 별을 누르면 즐겨찾기, 꾹 눌러 끌면 순서가 바뀌어요."
        ] },
        { title: "같은 Wi‑Fi로 함께 하기", steps: [
          "모두 같은 공유기에 연결해요.",
          "한 기기에서 '방 만들기', 다른 기기에서 '방 찾기'를 눌러요.",
          "방이 안 보이면 방 번호를 직접 입력해요."
        ] }
      ],
      notes: [
        "학교 공유기가 기기끼리의 연결을 막으면 함께 하기가 안 돼요. 한 기기의 핫스팟에 모두 연결하세요."
      ],
      info: [["버전", "1.10.4"], ["업데이트", "2026.11.14"], ["기기", "Android 태블릿·휴대폰"], ["파일 크기", "110MB"], ["함께 하기", "같은 Wi‑Fi 2~4명"]],
      news: { title: "즐겨찾기와 순서 바꾸기가 생겼어요", points: [
        "게임 카드의 별을 누르면 맨 위 즐겨찾기로 올라가요",
        "카드를 꾹 눌러 끌면 순서를 바꿀 수 있어요",
        "Wi‑Fi 방 찾기에서 하던 방으로 다시 들어갈 수 있어요"
      ] }
    },
    {
      id: "dsrock", order: 6, name: "대성모여락", alias: "DSrock", cat: "learn",
      devices: ["web"], version: "", date: "2026-11-10",
      color: "#0b5a87", ink: "#ffffff", shape: "can", icon: "assets/icons/dsrock.png",
      tagline: "카훗처럼 게임하듯 푸는 형성평가 웹",
      desc: "선생님이 한글 수식 편집기와 같은 방식으로 문제를 만들고 전자칠판으로 진행해요. 학생은 태블릿이나 휴대폰으로 입장 코드만 넣고 참여해요. 순위와 시상대로 분위기를 띄우고, 학생 기록은 차곡차곡 쌓여요.",
      features: [
        "한글 수식 편집기와 같은 방식의 수식 입력기",
        "입장 코드와 QR로 바로 참여, 설치 필요 없음",
        "정답 공개 때 보기별 선택 분포와 순위 변동",
        "문제 예고(연습·1.5배·2배), 시상대와 효과음",
        "일시정지·건너뛰기, 막판 순위 숨기기",
        "학생별 누적 기록, CSV 내보내기, 공개 퀴즈 공유"
      ],
      downloads: [
        { dev: "web", label: "대성모여락 열기", size: "", note: "ds-rock.leejsool.workers.dev", url: "https://ds-rock.leejsool.workers.dev" }
      ],
      install: [
        { title: "설치 없이 바로", steps: [
          "'대성모여락 열기'를 누르거나 주소를 브라우저에 입력해요.",
          "휴대폰·태블릿은 브라우저 메뉴의 '홈 화면에 추가'로 앱처럼 둘 수 있어요."
        ] }
      ],
      usage: [
        { title: "선생님", steps: [
          "받은 계정으로 로그인해요. 첫 로그인 때 비밀번호를 바꿔요.",
          "퀴즈를 만들거나 공개 퀴즈를 골라요.",
          "게임을 열면 전자칠판에 입장 코드와 QR이 떠요.",
          "모두 제출하면 정답과 순위가 나오고, 끝나면 시상대가 올라와요."
        ] },
        { title: "학생", steps: [
          "QR을 찍거나 주소로 들어가요.",
          "입장 코드와 아이디를 넣고 기다려요.",
          "문제가 뜨면 답을 고르고, 연습장에 풀이를 써도 돼요."
        ] }
      ],
      notes: [
        "선생님 계정은 관리자가 만들어 드려요. 학생은 계정 없이 입장 코드만 있으면 돼요.",
        "인터넷이 연결된 최신 브라우저에서 써요."
      ],
      info: [["종류", "웹 (설치 없음)"], ["업데이트", "2026.11.10"], ["선생님", "PC·전자칠판"], ["학생", "태블릿·휴대폰"], ["계정", "선생님만 필요"]],
      news: { title: "효과음과 시상식이 생겼어요", points: [
        "입장·제출·정답 공개·순위 이동 때 효과음이 나요",
        "시상식에서 3위, 2위, 1위가 차례로 올라와요",
        "문제마다 연습·1.5배·2배 예고, 막판 순위 숨기기를 고를 수 있어요"
      ] }
    }
  ],

  /* 업데이트 기록: 최신이 위. from 은 이전 버전, to 는 새 버전, isNew 는 첫 배포 */
  log: [
    { date: "2026-12-15", app: "ytdl", from: "1.0.2", to: "1.0.3", text: "복사한 링크를 앱을 열자마자 읽어 제목·썸네일·길이 먼저 보기, 조회 중에도 형식·구간 고르기, 같은 영상 중복 조회 줄임" },
    { date: "2026-12-11", app: "dsnote", from: "1.2.2", to: "1.2.3", text: "아래 툴바에 실행 취소, 꾹 눌러 그린 직사각형 반듯하게, 점 찍기가 긁어 지우기로 잘못 알던 문제 고침" },
    { date: "2026-12-11", app: "dsmuse", from: "1.1.5", to: "1.1.6", text: "새 피아노 음색과 잔향, 악보 재생에서 낮은 음을 조금 여리게" },
    { date: "2026-12-11", app: "dsmuse", from: "1.1.4", to: "1.1.5", text: "악보 읽기 뒤 바로 악보 보기, 읽은 코드가 코드 화면에, 악보 이미지 확대·축소" },
    { date: "2026-12-10", app: "dsmuse", from: "1.1.3", to: "1.1.4", text: "노래 채보 박자 어긋남 수정(정확도 92.1% → 93.3%), 코드 재생 개선, 홈에서 모델 관리" },
    { date: "2026-12-09", app: "dsmuse", from: "1.1.2", to: "1.1.3", text: "더 빠른 멜로디 모델과 작업 처리" },
    { date: "2026-12-08", app: "dsmuse", from: "1.1.1", to: "1.1.2", text: "멜로디 모델로 보컬 음표, 코드 인식 개선, 악보 읽기 고침" },
    { date: "2026-12-07", app: "ytdl", from: "1.0.1", to: "1.0.2", text: "Android 새 설치에서 검색·다운로드 오류 고침, Android 파일은 arm64 하나로" },
    { date: "2026-12-07", app: "ytdl", from: "1.0.0", to: "1.0.1", text: "앱 안에서 유튜브를 검색해 바로 받기" },
    { date: "2026-12-07", app: "dsmuse", from: "1.1.0", to: "1.1.1", text: "코드 악보, 코드 연주 방식, 프로젝트 이름 바꾸기, 페이지 설정, 도움말 둘러보기" },
    { date: "2026-12-07", app: "dsdorm", text: "점호하기 화면에 날짜 이동 화살표" },
    { date: "2026-12-06", app: "dsmuse", from: "1.0.0", to: "1.1.0", text: "연습 화면에서 녹음하기" },
    { date: "2026-12-05", app: "dsmuse", to: "1.0.0", isNew: true, text: "첫 배포: Windows와 Android" },
    { date: "2026-11-27", app: "dsdorm", text: "학생 정보 창에 벌점내역, 전교생 목록에서 현재 기숙사생 바로 열기" },
    { date: "2026-11-24", app: "dsnote", from: "1.2.1", to: "1.2.2", text: "업데이트 자동 확인, 플로팅 툴바 기본으로 켜짐·작은 단추·더 투명하게" },
    { date: "2026-11-23", app: "dsnote", from: "1.2.0", to: "1.2.1", text: "플로팅 툴바, 긁어 지우기가 m·w 같은 글자를 지우던 문제 고침" },
    { date: "2026-11-16", app: "ytdl", to: "1.0.0", isNew: true, text: "첫 배포: Windows와 Android" },
    { date: "2026-11-14", app: "tabgame", from: "1.10.3", to: "1.10.4", text: "즐겨찾기, 카드 순서 바꾸기, 하던 Wi‑Fi 방 다시 들어가기, 야추 점수 건너뛰기" },
    { date: "2026-11-13", app: "tabgame", from: "1.10.2", to: "1.10.3", text: "새 앱 아이콘, 야추 빠른 진행, 낮은 사양 기기에서 버벅임 줄임" },
    { date: "2026-11-13", app: "dsdorm", text: "신입생 수험번호 일괄 등록과 방배정, 호실 관리에 방배정 단추 모음" },
    { date: "2026-11-10", app: "dsrock", text: "효과음, 시상식 3·2·1위 차례 공개, 문제 예고(연습·1.5배·2배), 막판 순위 숨기기" }
  ]
};
