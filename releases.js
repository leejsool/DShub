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
      "version": "1.1.7",
      "date": "2026-12-16",
      "downloads": [
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-windows-setup.exe",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.7/DSmuse-1.1.7-windows-setup.exe",
          "size": "88MB"
        },
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm64.apk",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.7/DSmuse-1.1.7-android-arm64.apk",
          "size": "137MB"
        },
        {
          "from": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.6/DSmuse-1.1.6-android-arm.apk",
          "url": "https://github.com/leejsool/DSmuse-releases/releases/download/v1.1.7/DSmuse-1.1.7-android-arm.apk",
          "size": "124MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.1.7"
        ],
        [
          "업데이트",
          "2026.12.16"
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
        "title": "앱 이름이 GCDS muse로 바뀌었고, PC에서 음원을 훨씬 깨끗하게 나누는 고품질 분리를 쓸 수 있어요",
        "points": [
          "앱 이름: DSmuse에서 GCDS muse로 바꿨어요",
          "고품질 음원 분리 (Windows): 음원 분리가 새 고품질 모델로 보컬·드럼·베이스·기타·피아노·그 밖의 악기를 나눠요",
          "Windows 프로젝트 화면: 음원을 나눈 뒤에는 악기별 채보가 맨 앞에 와요",
          "고품질 보컬, 고품질 기타 다듬기를 없앴어요"
        ]
      },
      "log": [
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
      "version": "1.0.5",
      "date": "2026-12-18",
      "downloads": [
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-setup.exe",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.5/YTDL-1.0.5-windows-setup.exe",
          "size": "26MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-x64.zip",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.5/YTDL-1.0.5-windows-x64.zip",
          "size": "33MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-android-arm64.apk",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.5/YTDL-1.0.5-android-arm64.apk",
          "size": "87MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.0.5"
        ],
        [
          "업데이트",
          "2026.12.18"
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
        "title": "받기 전에 앱 안에서 영상을 바로 볼 수 있어요",
        "points": [
          "앱에서 바로 보기: 영상 정보 카드의 썸네일 ▶ 를 누르면 받지 않고 그 자리에서 재생해요",
          "영화관 모드(넓은 화면): 조작 막대의 전체 화면 단추 옆 단추를 누르면 플레이어가 화면 너비만큼 커지고 화면 가운데로 옮겨져요",
          "전체 화면에서도 조작 막대의 ⚙ 단추로 화질을 바꿀 수 있어요",
          "진행바를 눌러 다른 곳으로 건너뛰는 시간이 약 1초에서 0.3~0.5초로 줄었어요"
        ]
      },
      "log": [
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
