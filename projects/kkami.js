// 프로젝트: kkami
(window.PROJECTS ||= []).push({
  id: "kkami",
  title: "AI 고양이 친구 '까미'",
  summary: "말을 걸면 GPT가 대답하고, Live2D 고양이 캐릭터가 일본어 목소리와 행동으로 반응하는 AI 친구",
  details: [
    "마이크로 말을 걸면 음성을 인식해 GPT에게 보내고, 캐릭터 '까미'의 대답을 일본어 음성으로 들려주는 AI 친구 프로그램입니다. 대답과 함께 고른 행동(하품, 그루밍, 하악질 등)이 VTube Studio의 Live2D 모델에 그대로 재생됩니다.",
    "캐릭터 프롬프트로 말투와 성격을 정하고, 응답을 '한국어 / 일본어 / 행동' 형식으로 받아 파싱합니다. 한국어는 화면에, 일본어는 VOICEVOX로 음성 합성해 재생합니다.",
    "대화 내용을 FAISS 벡터 DB에 쌓아 두고 비슷한 기억을 찾아 프롬프트에 넣어서, 앞에서 알려 준 이름 같은 정보를 기억하고 대답합니다."
  ],
  features: [
    "RealtimeSTT(Whisper)로 한국어 실시간 음성 인식",
    "GPT-4 Turbo + 캐릭터 프롬프트로 한국어·일본어 동시 응답",
    "LangChain + FAISS로 대화 기억(장기 메모리)",
    "VOICEVOX 일본어 음성 합성",
    "pyvts로 VTube Studio 핫키를 호출해 8가지 행동 재생"
  ],
  en: {
    title: "AI Cat Friend 'Kkami'",
    summary: "An AI friend: talk to it and GPT replies while a Live2D cat character reacts with a Japanese voice and actions",
    details: [
      "An AI friend program that recognizes your speech from the microphone, sends it to GPT, and plays the character Kkami's reply in a Japanese voice. The action chosen with each reply (yawning, grooming, hissing and more) plays on a Live2D model in VTube Studio.",
      "A character prompt sets the tone and personality, and replies come back in a 'Korean / Japanese / action' format that is then parsed. The Korean text is shown on screen, and the Japanese is synthesized with VOICEVOX and played aloud.",
      "Conversations are stored in a FAISS vector DB, and similar memories are pulled into the prompt, so it remembers things you told it earlier, like your name."
    ],
    features: [
      "Real-time Korean speech recognition with RealtimeSTT (Whisper)",
      "Korean and Japanese replies at once with GPT-4 Turbo + a character prompt",
      "Long-term conversation memory with LangChain + FAISS",
      "Japanese speech synthesis with VOICEVOX",
      "Eight actions played by calling VTube Studio hotkeys through pyvts"
    ]
  },
  stack: ["Python", "OpenAI API", "LangChain", "FAISS", "VOICEVOX", "VTube Studio"],
  category: "AI",
  year: 2025,
  image: "",
  icon: "🐱",
  links: [],
  featured: 1
});
