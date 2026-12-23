/*
  자동으로 만드는 파일이에요. 직접 고치지 마세요.
  GitHub Actions(.github/workflows/releases.yml)가 1시간마다 각 앱의 GitHub 릴리스를 확인해
  apps.js 보다 새 버전이 있으면 여기에 적고, 페이지는 이 내용을 apps.js 위에 덮어 보여 줘요.
  apps.js 의 version 을 새 버전으로 고치면 그 앱은 다시 apps.js 내용으로 보여요.
*/
window.HUB_RELEASES = {
  "apps": {
    "dsmuse": {
      "base": "1.1.6",
      "version": "1.1.8",
      "date": "2026-12-23",
      "downloads": [
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-windows-setup.exe",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.8/DSmuse-1.1.8-windows-setup.exe",
          "size": "88MB"
        },
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm64.apk",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.8/DSmuse-1.1.8-android-arm64.apk",
          "size": "137MB"
        },
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm.apk",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.8/DSmuse-1.1.8-android-arm.apk",
          "size": "124MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.1.8"
        ],
        [
          "업데이트",
          "2026.12.23"
        ],
        [
          "기기",
          "Windows 10·11, Android"
        ],
        [
          "파일 크기",
          "88MB, APK 137MB"
        ],
        [
          "이용 조건",
          "비상업 용도"
        ]
      ],
      "news": {
        "title": "프로젝트 화면이 다음에 할 일을 알려 주고, 피아노 채보에서 잘못 들어가던 음이 크게 줄었어요",
        "points": [
          "추천 버튼: 다음에 누를 버튼을 테두리 빛과 \"추천\" 표시로 알려 줘요",
          "채보 버튼 하나로: 따로 있던 악기별 채보와 다성 채보를 채보 버튼으로 합쳤어요",
          "피아노 채보 정확도: 낮은 화음 위에 엉뚱하게 붙던 아주 높은 음, 다른 악기에서 새어 들어온 음, 아주 짧은 음, 모델이 확신하지 못한 음을 걸러 내요",
          "악보 다시 만들기: 악기 하나만 다시 채보했을 때 다른 악기에서 고쳐 둔 악보까지 지워지던 문제를 고쳤어요"
        ]
      },
      "log": [
        {
          "date": "2026-12-23",
          "app": "dsmuse",
          "from": "1.1.7",
          "to": "1.1.8",
          "text": "프로젝트 화면이 다음에 할 일을 알려 주고, 피아노 채보에서 잘못 들어가던 음이 크게 줄었어요"
        },
        {
          "date": "2026-12-16",
          "app": "dsmuse",
          "from": "1.1.6",
          "to": "1.1.7",
          "text": "앱 이름이 GCDS muse로 바뀌었고, PC에서 음원을 훨씬 깨끗하게 나누는 고품질 분리를 쓸 수 있어요"
        }
      ]
    },
    "ytdl": {
      "base": "1.0.3",
      "version": "1.0.8",
      "date": "2026-12-23",
      "downloads": [
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-setup.exe",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.8/YTDL-1.0.8-windows-setup.exe",
          "size": "26MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-x64.zip",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.8/YTDL-1.0.8-windows-x64.zip",
          "size": "33MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-android-arm64.apk",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.8/YTDL-1.0.8-android-arm64.apk",
          "size": "87MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.0.8"
        ],
        [
          "업데이트",
          "2026.12.23"
        ],
        [
          "기기",
          "Windows 10·11, Android 10 이상"
        ],
        [
          "파일 크기",
          "26MB, APK 87MB"
        ],
        [
          "값",
          "무료"
        ]
      ],
      "news": {
        "title": "재생 중에 유튜브 연결이 끊기면 화면은 멈추고 소리만 계속 나오던 문제를 고쳤어요",
        "points": [
          "영상을 고른 뒤 재생이 시작될 때까지의 시간을 줄였어요",
          "두 번 누르기나 화살표 키로 조금씩 건너뛸 때 더 빨리 이어져요",
          "태블릿은 이제 1080p로 재생을 시작해요",
          "옵션 → 재생 화질에서 처음 화질을 자동, 1080p, 720p, 480p, 360p 중에서 고를 수 있어요"
        ]
      },
      "log": [
        {
          "date": "2026-12-23",
          "app": "ytdl",
          "from": "1.0.7",
          "to": "1.0.8",
          "text": "재생 중에 유튜브 연결이 끊기면 화면은 멈추고 소리만 계속 나오던 문제를 고쳤어요"
        },
        {
          "date": "2026-12-22",
          "app": "ytdl",
          "from": "1.0.6",
          "to": "1.0.7",
          "text": "휴대폰에서 영상의 가운데보다 오른쪽을 두 번 누르면 +5초, 왼쪽을 두 번 누르면 -5초로 건너뛰어요"
        },
        {
          "date": "2026-12-21",
          "app": "ytdl",
          "from": "1.0.5",
          "to": "1.0.6",
          "text": "휴대폰과 태블릿에서도 재생·다운로드 탭을 열면 조회 엔진을 미리 준비해요"
        },
        {
          "date": "2026-12-18",
          "app": "ytdl",
          "from": "1.0.4",
          "to": "1.0.5",
          "text": "받기 전에 앱 안에서 영상을 바로 볼 수 있어요"
        },
        {
          "date": "2026-12-16",
          "app": "ytdl",
          "from": "1.0.3",
          "to": "1.0.4",
          "text": "Windows와 Android에서 검색어로 유튜브 영상을 찾을 때 첫 결과가 더 빨리 표시돼요"
        }
      ]
    }
  }
};
