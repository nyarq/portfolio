/*
 * 포트폴리오에 보여줄 프로젝트 목록.
 * 새 프로젝트를 올리려면 아래 템플릿을 복사해 PROJECTS 배열 안에 붙여 넣고 내용을 바꾸면 돼요.
 * 목록이 비어 있으면 사이트에는 "준비 중" 안내가 보여요.
 *
 *   id       : 영문/숫자로 된 고유 이름 (주소 #id 로 상세 창을 바로 열 수 있어요)
 *   title    : 프로젝트 이름
 *   summary  : 카드에 보이는 한 줄 소개
 *   details  : 상세 창에 보이는 문단들 (배열, 한 항목 = 한 문단)
 *   features : 주요 기능 목록 (선택)
 *   stack    : 사용 기술 (필터 버튼이 여기서 자동으로 만들어져요)
 *   category : "AI" | "자동화" | "웹" | "도구" 등 자유롭게
 *   year     : 만든 해
 *   image    : 대표 이미지 경로, 예) "images/my-project.png" (비우면 icon으로 자동 썸네일)
 *   icon     : 이미지가 없을 때 썸네일에 들어갈 이모지
 *   links    : [{ label: "GitHub", url: "https://..." }] (선택)
 *   featured : 1, 2, 3 을 적으면 Projects 맨 위 '대표작' 칸에 그 순서로 크게 보여요 (선택, 최대 3개)
 *              대표작도 아래 '전체 프로젝트' 목록에는 그대로 나와요
 *   en       : 영어 화면(EN)에서 보일 내용 (선택). title, summary, details, features, category 를
 *              적을 수 있고, 빠진 항목은 한국어가 그대로 보여요
 *
 * ---- 템플릿 ----
 *  {
 *    id: "my-project",
 *    title: "프로젝트 이름",
 *    summary: "한 줄 소개",
 *    details: ["첫 번째 문단", "두 번째 문단"],
 *    features: ["기능 1", "기능 2"],
 *    stack: ["Python"],
 *    category: "AI",
 *    year: 2026,
 *    image: "",
 *    icon: "🚀",
 *    links: [{ label: "GitHub", url: "https://github.com/nyarq/..." }],
 *    featured: false,
 *    en: {
 *      title: "Project name",
 *      summary: "One-line summary",
 *      details: ["First paragraph", "Second paragraph"],
 *      features: ["Feature 1", "Feature 2"]
 *    }
 *  },
 */
const PROJECTS = [
  {
    id: "evoker",
    title: "Persona 3 Evoker 웹캠 효과",
    summary: "손으로 총 모양을 만들어 관자놀이에 대면, 게임 컷신처럼 화면이 변하는 실시간 웹캠 효과",
    details: [
      "게임 페르소나 3의 '소환기' 연출을 웹캠으로 재현한 프로그램이에요. 검지와 엄지로 총 모양을 만들어 관자놀이에 3초간 대면 조준이 완료되고, 손을 위로 튕기면 발사돼요.",
      "발사 순간 화면이 푸른 4톤 흑백 컷신 스타일로 바뀌고, 손 반대편 머리에서 파란 잉크와 유리 파편이 터진 뒤 그 장면에서 화면이 정지해요.",
      "MediaPipe로 손·얼굴을 추적하고, 셀피 세그멘테이션 모델로 배경·피부·머리카락을 나눠 영역별로 다른 톤을 입혔어요."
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
  },
  {
    id: "kkami",
    title: "AI 고양이 친구 '까미'",
    summary: "말을 걸면 GPT가 대답하고, Live2D 고양이 캐릭터가 일본어 목소리와 행동으로 반응하는 AI 친구",
    details: [
      "마이크로 말을 걸면 음성을 인식해 GPT에게 보내고, 캐릭터 '까미'의 대답을 일본어 음성으로 들려주는 AI 친구 프로그램이에요. 대답과 함께 고른 행동(하품, 그루밍, 하악질 등)이 VTube Studio의 Live2D 모델에 그대로 재생돼요.",
      "캐릭터 프롬프트로 말투와 성격을 정하고, 응답을 '한국어 / 일본어 / 행동' 형식으로 받아 파싱해요. 한국어는 화면에, 일본어는 VOICEVOX로 음성 합성해 재생해요.",
      "대화 내용을 FAISS 벡터 DB에 쌓아 두고 비슷한 기억을 찾아 프롬프트에 넣어서, 앞에서 알려 준 이름 같은 정보를 기억하고 대답해요."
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
  },
  {
    id: "ai-friend-prototype",
    title: "AI 캐릭터 음성 파이프라인 (프로토타입)",
    summary: "음성 인식 → 음성 합성 → Live2D 표정 변화를 하나로 잇는 AI 캐릭터의 첫 번째 뼈대",
    details: [
      "'까미'를 만들기 전에, 말하는 AI 캐릭터에 필요한 부품을 하나씩 만들고 연결해 본 프로토타입이에요.",
      "마이크 입력을 텍스트로 바꾸고, 대답을 VOICEVOX로 음성으로 만든 뒤, 감정에 맞는 표정을 VTube Studio 모델에 적용하는 흐름을 구현했어요. 입 모양 파라미터를 직접 조절하는 립싱크도 실험했어요."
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
  },
  {
    id: "local-llm",
    title: "로컬 LLM 구축 (Ollama)",
    summary: "GGUF 양자화 모델을 Ollama에 올려 인터넷 없이 내 PC에서 돌아가는 한국어 챗봇 만들기",
    details: [
      "API 없이 내 컴퓨터에서 바로 돌아가는 LLM을 만들기 위해, Q5_K_M으로 양자화된 GGUF 모델(약 7.6GB)을 Ollama에 등록했어요.",
      "Modelfile에서 모델에 맞는 대화 템플릿과 종료 토큰을 직접 정의하고, 시스템 프롬프트로 '짧게 한국어로 대답'하도록 맞췄어요."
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
  },
  {
    id: "rag-web-search",
    title: "RAG 질의응답 + 웹 검색 분기",
    summary: "질문에 따라 저장된 문서(FAISS)와 웹 검색 중 알맞은 곳에서 정보를 찾아 답하는 RAG 구조",
    details: [
      "LLM이 모르는 내용도 답할 수 있도록, 저장해 둔 문서를 벡터 검색해 프롬프트에 넣어 주는 RAG(검색 증강 생성) 구조를 만들었어요.",
      "'오늘', '최근'처럼 최신 정보가 필요한 질문이면 문서 검색 대신 웹 검색으로 정보를 가져오도록 분기하는 구조로 설계했어요."
    ],
    features: [
      "OpenAI 임베딩 + FAISS 벡터 검색",
      "검색한 문맥을 프롬프트에 넣어 GPT-4로 답변 생성",
      "질문 키워드로 문서 검색 / 웹 검색 분기"
    ],
    en: {
      title: "RAG Q&A + Web Search Routing",
      summary: "A RAG setup that answers from stored documents (FAISS) or a web search, depending on the question",
      details: [
        "To let an LLM answer questions about things it doesn't know, I built a RAG (retrieval-augmented generation) setup that runs a vector search over stored documents and adds the results to the prompt.",
        "I designed it so that questions needing fresh information, such as ones with 'today' or 'recently', are routed to a web search instead of the document search."
      ],
      features: [
        "OpenAI embeddings + FAISS vector search",
        "Answers generated by GPT-4 with the retrieved context in the prompt",
        "Routing between document search and web search by question keywords"
      ]
    },
    stack: ["Python", "LangChain", "FAISS", "OpenAI API"],
    category: "AI",
    year: 2025,
    image: "",
    icon: "🔎",
    links: [],
    featured: 2
  }
];
