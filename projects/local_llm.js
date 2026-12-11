// 프로젝트: local_llm
(window.PROJECTS ||= []).push({
  id: "local-llm",
  title: "로컬 LLM 구축 (Ollama)",
  summary: "GGUF 양자화 모델을 Ollama에 올려 인터넷 없이 내 PC에서 돌아가는 한국어 챗봇 만들기",
  details: [
    "API 없이 내 컴퓨터에서 바로 돌아가는 LLM을 만들기 위해, Q5_K_M으로 양자화된 GGUF 모델(약 7.6GB)을 Ollama에 등록했습니다.",
    "Modelfile에서 모델에 맞는 대화 템플릿과 종료 토큰을 직접 정의하고, 시스템 프롬프트로 '짧게 한국어로 대답'하도록 맞췄습니다."
  ],
  features: [
    "GGUF(Q5_K_M) 양자화 모델 로컬 실행",
    "Modelfile로 대화 템플릿·종료 토큰 직접 정의",
    "시스템 프롬프트로 응답 언어와 길이 조절"
  ],
  en: {
    title: "Local LLM Setup (Ollama)",
    summary: "Running a quantized GGUF model on Ollama to make a Korean chatbot that works offline on my own PC",
    details: [
      "To build an LLM that runs right on my computer without an API, I registered a Q5_K_M-quantized GGUF model (about 7.6 GB) with Ollama.",
      "In the Modelfile I defined the chat template and stop tokens for the model myself, and used a system prompt so it answers briefly in Korean."
    ],
    features: [
      "Running a GGUF (Q5_K_M) quantized model locally",
      "Chat template and stop tokens defined in a Modelfile",
      "Response language and length controlled with a system prompt"
    ]
  },
  stack: ["Ollama", "GGUF", "LLM"],
  category: "AI",
  year: 2025,
  image: "",
  icon: "🦙",
  links: []
});
