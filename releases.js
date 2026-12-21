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
      "version": "1.0.6",
      "date": "2026-12-21",
      "downloads": [
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-setup.exe",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.6/YTDL-1.0.6-windows-setup.exe",
          "size": "26MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-windows-x64.zip",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.6/YTDL-1.0.6-windows-x64.zip",
          "size": "34MB"
        },
        {
          "from": "https://github.com/leejsool/YTDL/releases/download/v1.0.3/YTDL-1.0.3-android-arm64.apk",
          "url": "https://github.com/leejsool/YTDL/releases/download/v1.0.6/YTDL-1.0.6-android-arm64.apk",
          "size": "87MB"
        }
      ],
      "info": [
        [
          "버전",
          "1.0.6"
        ],
        [
          "업데이트",
          "2026.12.21"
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
        "title": "휴대폰과 태블릿에서도 재생·다운로드 탭을 열면 조회 엔진을 미리 준비해요",
        "points": [
          "빠른 조회가 지원되지 않는 영상은 기존 방법으로 다시 조회해요",
          "재생 탭에서 즐겨찾기, 나중에 볼 영상, 재생목록, 최근 재생, 추천, 채널, 구독, 댓글을 이용할 수 있어요",
          "마지막으로 사용한 탭을 기억해요"
        ]
      },
      "log": [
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
