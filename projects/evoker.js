// 프로젝트: evoker
(window.PROJECTS ||= []).push({
  id: "evoker",
  title: "Persona 3 Evoker 웹캠 효과",
  summary: "손으로 총 모양을 만들어 관자놀이에 대면, 게임 컷신처럼 화면이 변하는 실시간 웹캠 효과",
  details: [
    "게임 페르소나 3의 '소환기' 연출을 웹캠으로 재현한 프로그램입니다. 검지와 엄지로 총 모양을 만들어 관자놀이에 3초간 대면 조준이 완료되고, 손을 위로 튕기면 발사됩니다.",
    "발사 순간 화면이 푸른 4톤 흑백 컷신 스타일로 바뀌고, 손 반대편 머리에서 파란 잉크와 유리 파편이 터진 뒤 그 장면에서 화면이 정지합니다.",
    "MediaPipe로 손·얼굴을 추적하고, 셀피 세그멘테이션 모델로 배경·피부·머리카락을 나눠 영역별로 다른 톤을 입혔습니다."
  ],
  features: [
    "MediaPipe Hands로 총 모양 제스처와 '튕기기' 동작 감지",
    "빠른 동작으로 손 추적이 끊겨도 발사로 인식하는 보정 로직",
    "멀티클래스 세그멘테이션 + CLAHE + 4톤 양자화로 컷신 스타일 렌더링",
    "잉크 번짐·유리 파편 파티클 애니메이션"
  ],
  en: {
    title: "Persona 3 Evoker Webcam Effect",
    summary: "A real-time webcam effect: make a finger gun, hold it to your temple, and the screen turns into a game cutscene",
    details: [
      "A program that recreates the 'Evoker' scene from Persona 3 with a webcam. Make a gun with your index finger and thumb and hold it to your temple for 3 seconds to aim, then flick your hand upward to fire.",
      "The moment you fire, the screen switches to a blue four-tone cutscene style, blue ink and glass shards burst from the opposite side of your head, and the frame freezes on that scene.",
      "MediaPipe tracks the hands and face, and a selfie segmentation model separates the background, skin and hair so each region gets its own tone."
    ],
    features: [
      "Finger-gun gesture and 'flick' detection with MediaPipe Hands",
      "Correction logic that still counts a shot when fast motion breaks hand tracking",
      "Cutscene-style rendering with multiclass segmentation + CLAHE + four-tone quantization",
      "Ink-splash and glass-shard particle animation"
    ]
  },
  stack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
  category: "AI",
  year: 2026,
  image: "",
  icon: "🔫",
  links: []
});
