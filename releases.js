/*
  자동으로 만드는 파일이에요. 직접 고치지 마세요.
  GitHub Actions(.github/workflows/releases.yml)가 1시간마다 각 앱의 GitHub 릴리스를 확인해
  apps.js 보다 새 버전이 있으면 여기에 적고, 페이지는 이 내용을 apps.js 위에 덮어 보여 줘요.
  apps.js 의 version 을 새 버전으로 고치면 그 앱은 다시 apps.js 내용으로 보여요.
*/
window.HUB_RELEASES = {
  "apps": {
    "ytdl": {
      "base": "1.0.3",
      "version": "1.0.4",
      "date": "2026-12-16",
      "downloads": [
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-setup.exe",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.4/YTDL-1.0.4-windows-setup.exe",
          "size": "11MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-x64.zip",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.4/YTDL-1.0.4-windows-x64.zip",
          "size": "13MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-android-arm64.apk",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.4/YTDL-1.0.4-android-arm64.apk",
          "size": "81MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.0.4"
        ],
        [
          "업데이트",
          "2026.12.16"
        ],
        [
          "기기",
          "Windows 10·11, Android 10 이상"
        ],
        [
          "파일 크기",
          "11MB, APK 81MB"
        ],
        [
          "값",
          "무료"
        ]
      ],
      "news": {
        "title": "Windows와 Android에서 검색어로 유튜브 영상을 찾을 때 첫 결과가 더 빨리 표시돼요",
        "points": [
          "검색창에 검색어를 입력하고 엔터나 돋보기를 누르면 유튜브에서 영상 목록을 바로 가져와요",
          "결과 더 보기를 누르면 이미 받은 영상을 먼저 보여 주고, 필요할 때 다음 페이지를 요청해요",
          "같은 검색을 연달아 요청해도 한 번만 조회해요"
        ]
      },
      "log": [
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
