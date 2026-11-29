// 자동 생성 파일 — 손으로 고치지 않는다. 원본: docs/naegabrand/examples.json
// 만들기: python scripts/build_examples.py   (검사: --check)
// 읽는 쪽(app.js)은 이 파일이 없거나 깨져도 기본값으로 돌아간다.

export const EXAMPLES = {
  "version": "v0",
  "updated": "2026-11-26",
  "note": "내가브랜드 예시 글 데이터. 웹(app/examples.js)과 카카오 챗봇이 같이 읽는다. 카드는 입력창에 글자로 들어갈 뿐이고, 고르고 고치는 건 사용자다. who:fictional 카드는 모두 가상(fictional:true)이며 화면에 '가상' 꼬리표를 단다. who:chair 카드는 의장이 직접 준 말만 쓰고 source 가 필수다. status:pending 카드는 word·reason·journey 가 null 이다(지어낸 내용이 들어갈 자리를 구조로 막는다). route: 장면·물건·말·소리·시간.",
  "rules": {
    "reasonMaxChars": 30,
    "reasonMaxCharsNote": "공백 포함 30자 안팎(진 디자이너 추정, 렌더 확인 전). 윤 개발자가 상수로 한 곳에 둔다.",
    "wordMustMatchNamingWords": true
  },
  "firstQuestion": {
    "id": "q-first",
    "text": "오늘이나 요즘 본 풍경 중에 기억에 남는 건?",
    "source": "R-036 (2026-11-20 의장 예시), questions-v0.md 1번",
    "chips": [
      "출근길 하늘",
      "창밖에 내리던 비",
      "밤 편의점 불빛",
      "골목 고양이",
      "지하철 창에 비친 나"
    ],
    "allowFreeText": true,
    "hypothesis": "풍경이 가장 잘 나온다는 근거는 아직 없다(가설). B4 사람 검증에서 막히는 질문을 보고 바꾼다."
  },
  "startWords": [
    "다정",
    "하늘",
    "산책",
    "고양이",
    "새벽",
    "웃음",
    "바다",
    "커피"
  ],
  "cards": [
    {
      "id": "fic-scene",
      "route": "장면",
      "who": "fictional",
      "fictional": true,
      "status": "ready",
      "word": "노을",
      "reason": "퇴근길 노을은 하루도 같은 색이 없어서",
      "journey": [
        {
          "step": 1,
          "text": "처음엔 단어가 안 떠올랐어. 첫 질문(오늘 본 풍경)에서 '퇴근길 노을'을 눌렀어."
        },
        {
          "step": 2,
          "text": "그 단어 하나가 시작이 됐어: 노을."
        },
        {
          "step": 3,
          "text": "한 번 더 물어봤어, 그거 뭐가 좋았어? 나는 '그때 분위기'를 골랐어. 하루가 끝나는 걸 천천히 보여 주는 느낌이 좋았어."
        },
        {
          "step": 4,
          "text": "선물한다면 누구에게? 매일 같은 길로 퇴근하는 친구. 색은 주황빛."
        },
        {
          "step": 5,
          "text": "사전의 이름 중에 '낙조'(한자어 落照, 지는 해의 빛)를 골랐어. 소리가 조용해서."
        },
        {
          "step": 6,
          "text": "이유: 같은 길인데 노을은 매일 달라서, 그 하루를 기억하고 싶어서."
        }
      ],
      "source": null
    },
    {
      "id": "fic-thing",
      "route": "물건",
      "who": "fictional",
      "fictional": true,
      "status": "ready",
      "word": "책",
      "reason": "헌책에 남이 줄 친 문장이 좋았어",
      "journey": null,
      "source": null
    },
    {
      "id": "chair-word",
      "route": "말",
      "who": "chair",
      "fictional": false,
      "status": "ready",
      "word": "다정하다",
      "reason": "떠오른 기억",
      "journey": null,
      "source": "docs/naegabrand/example-chair.md ⑥ (2026-11-20 23:48, 의장이 직접 고름: 친구들이 자주 하는 말 → 다정하다, 한 번 더 → 떠오른 기억)"
    },
    {
      "id": "fic-word",
      "route": "말",
      "who": "fictional",
      "fictional": true,
      "status": "ready",
      "word": "위로",
      "reason": "동생이 해 준 '괜찮아' 한마디",
      "journey": null,
      "source": null
    },
    {
      "id": "fic-sound",
      "route": "소리",
      "who": "fictional",
      "fictional": true,
      "status": "ready",
      "word": "빗소리",
      "reason": "밤새 창을 두드리던 빗소리, 자장가 같았어",
      "journey": null,
      "source": null
    },
    {
      "id": "fic-time",
      "route": "시간",
      "who": "fictional",
      "fictional": true,
      "status": "ready",
      "word": "새벽",
      "reason": "아무도 없는 새벽 한 시간이 내 시간",
      "journey": null,
      "source": null
    },
    {
      "id": "chair-journey",
      "route": null,
      "who": "chair",
      "fictional": false,
      "status": "pending",
      "word": null,
      "reason": null,
      "journey": null,
      "source": null,
      "pendingNote": "의장이 이름·이미지를 어떻게 골랐는지 말해 주면 채운다(OPERATOR_TODO 2026-11-24). 그 전엔 지어내지 않고, 화면은 이 카드를 그리지 않는다(11-24 회의 결정)."
    }
  ],
  "questions": [
    {
      "id": "q-first",
      "ref": "firstQuestion",
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "pending",
          "text": null,
          "source": null,
          "pendingNote": "의장은 이 질문에 답한 적이 없다. 지어내지 않는다."
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "퇴근길에 본 노을. 하루도 같은 색이 없어.",
          "source": null
        }
      ]
    },
    {
      "id": "q-color",
      "text": "오늘을 색 하나로 말하면?",
      "chips": [
        "하늘색",
        "연두",
        "회색",
        "노랑",
        "남색"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "하늘색",
          "source": "example-chair.md ① (2026-11-20 23:11)"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "연두. 일이 풀린 날이라서.",
          "source": null
        }
      ]
    },
    {
      "id": "q-time",
      "text": "하루 중에 제일 좋아하는 시간은?",
      "chips": [
        "아침 첫 커피",
        "점심 직후",
        "퇴근길",
        "잠들기 전",
        "새벽"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "잠들기 전",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "아무도 안 깬 새벽.",
          "source": null
        }
      ]
    },
    {
      "id": "q-emoji",
      "text": "요즘 제일 많이 쓰는 이모지는?",
      "chips": [
        "웃는 얼굴",
        "하트",
        "엄지",
        "눈물 웃음",
        "별"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "스마일(웃는)",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "엄지. 말이 짧아도 마음은 전해지니까.",
          "source": null
        }
      ]
    },
    {
      "id": "q-food",
      "text": "오늘 먹은 것 중에 제일 기억나는 건?",
      "chips": [
        "밥",
        "빵",
        "커피",
        "간식",
        "야식"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "족발덮밥",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "식은 커피. 마시다 잊어버렸거든.",
          "source": null
        }
      ]
    },
    {
      "id": "q-play",
      "text": "어릴 때 질리지도 않고 했던 놀이는?",
      "chips": [
        "숨바꼭질",
        "구슬치기",
        "인형놀이",
        "그림 그리기",
        "자전거"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "간지럼 태우기",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "골목에서 해 질 때까지 자전거.",
          "source": null
        }
      ]
    },
    {
      "id": "q-said",
      "text": "친구들이 너한테 자주 하는 말은?",
      "chips": [
        "다정하다",
        "웃기다",
        "차분하다",
        "부지런하다",
        "엉뚱하다"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "다정하다",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "넌 참 느긋하다.",
          "source": null
        }
      ]
    },
    {
      "id": "q-saved",
      "text": "최근에 \"오, 이거 좋다\" 하고 저장해 둔 건?",
      "chips": [
        "노래",
        "사진",
        "글귀",
        "가게",
        "영상"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "고양이 이야기",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "어느 동네 빵집 사진.",
          "source": null
        }
      ]
    },
    {
      "id": "q-weekend",
      "text": "주말에 아무 계획 없으면 제일 먼저 하는 건?",
      "chips": [
        "늦잠",
        "산책",
        "전시 보러 가기",
        "청소",
        "영화"
      ],
      "answers": [
        {
          "who": "chair",
          "fictional": false,
          "status": "ready",
          "text": "전시회 보러 가기",
          "source": "example-chair.md ①"
        },
        {
          "who": "fictional",
          "fictional": true,
          "status": "ready",
          "text": "일단 동네 한 바퀴 걷기.",
          "source": null
        }
      ]
    }
  ]
};

// ---- 읽는 함수 (pending 은 그리지 않음, 의장 카드는 source 필수, 가상 카드는 꼬리표용 fictional 보장) ----
export const REASON_MAX_CHARS = (EXAMPLES.rules && EXAMPLES.rules.reasonMaxChars) || 30;

const str = (v) => typeof v === "string" && v.trim().length > 0;

function okCard(c) {
  if (!c || c.status !== "ready") return false;
  if (!str(c.word) || !str(c.reason)) return false;
  if (c.who === "chair") return c.fictional === false && str(c.source);
  if (c.who === "fictional") return c.fictional === true;
  return false;
}

// 화면에 그려도 되는 카드만. 가상 카드는 fictional:true 로 고정(꼬리표 "가상").
export function readCards(data = EXAMPLES) {
  const list = data && Array.isArray(data.cards) ? data.cards : [];
  return list.filter(okCard).map((c) => ({
    id: c.id, route: c.route || null, word: c.word.trim(), reason: c.reason.trim(),
    fictional: c.who === "fictional", journey: Array.isArray(c.journey) ? c.journey : null,
  }));
}

export function readStartWords(data = EXAMPLES) {
  const w = data && Array.isArray(data.startWords) ? data.startWords.filter(str) : [];
  return w.length ? w : null;
}

// 단서 질문: 의장 답이 ready 이고 source 가 있으면 의장 답, 아니면 가상 답(fictional 표시).
// 둘 다 쓸 수 없으면(예: pending) 그 질문은 건너뛴다 — 지어내지 않는다.
export function readClues(data = EXAMPLES) {
  const qs = data && Array.isArray(data.questions) ? data.questions : [];
  const out = [];
  for (const q of qs) {
    const text = q.text || (q.ref === "firstQuestion" && data.firstQuestion && data.firstQuestion.text);
    if (!str(text) || !Array.isArray(q.answers)) continue;
    const chair = q.answers.find((a) => a && a.who === "chair" && a.status === "ready" && a.fictional === false && str(a.text) && str(a.source));
    const fic = q.answers.find((a) => a && a.who === "fictional" && a.status === "ready" && a.fictional === true && str(a.text));
    const pick = chair || fic;
    if (!pick) continue;
    out.push({ id: q.id, q: text.trim(), a: pick.text.trim(), fictional: !chair });
  }
  return out;
}

export function readFirstQuestion(data = EXAMPLES) {
  const f = data && data.firstQuestion;
  if (!f || !str(f.text)) return null;
  return { text: f.text.trim(), chips: Array.isArray(f.chips) ? f.chips.filter(str) : [], allowFreeText: f.allowFreeText !== false };
}
