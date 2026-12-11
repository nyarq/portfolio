// 프로젝트: ai_friend_prototype
(window.PROJECTS ||= []).push({
  id: "ai-friend-prototype",
  title: "AI 캐릭터 음성 파이프라인 (프로토타입)",
  summary: "음성 인식 → 음성 합성 → Live2D 표정 변화를 하나로 잇는 AI 캐릭터의 첫 번째 뼈대",
  details: [
    "'까미'를 만들기 전에, 말하는 AI 캐릭터에 필요한 부품을 하나씩 만들고 연결해 본 프로토타입입니다.",
    "마이크 입력을 텍스트로 바꾸고, 대답을 VOICEVOX로 음성으로 만든 뒤, 감정에 맞는 표정을 VTube Studio 모델에 적용하는 흐름을 구현했습니다. 입 모양 파라미터를 직접 조절하는 립싱크도 실험했습니다."
  ],
  features: [
    "RealtimeSTT로 한국어 음성 인식 (CUDA)",
    "VOICEVOX 로컬 API로 음성 합성 후 재생",
    "pyvts로 VTube Studio 연결·인증, 감정별 핫키 실행",
    "입 모양 파라미터로 립싱크 실험"
  ],
  en: {
    title: "AI Character Voice Pipeline (Prototype)",
    summary: "The first skeleton of an AI character, linking speech recognition → speech synthesis → Live2D expressions",
    details: [
      "A prototype built before Kkami, making and connecting each part a talking AI character needs, one at a time.",
      "It turns microphone input into text, voices the reply with VOICEVOX, and applies an expression that matches the emotion to a VTube Studio model. I also experimented with lip sync by controlling the mouth parameter directly."
    ],
    features: [
      "Korean speech recognition with RealtimeSTT (CUDA)",
      "Speech synthesis and playback through the local VOICEVOX API",
      "Connecting and authenticating to VTube Studio with pyvts, and triggering hotkeys per emotion",
      "Lip-sync experiments using the mouth parameter"
    ]
  },
  stack: ["Python", "VOICEVOX", "VTube Studio", "pygame"],
  category: "AI",
  year: 2025,
  image: "",
  icon: "🎙️",
  links: [],
  featured: 3
});
