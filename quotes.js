// 12개 키워드와 정리된 72개 문장 전체를 표시합니다. 검토 메모와 출처는 데이터에 보존합니다.
// 원문 및 편집 상태는 data/quotes.json, 키워드는 data/keywords.json에 보존합니다.
// 레퍼런스 포스터에서 sRGB로 추출한 고정 팔레트. palette.js와 data/keywords.json에 같은 색을 보존합니다.
window.ARCHIVE_QUOTE_CANDIDATES = [
  {
    "id": "Q001",
    "text": "담당자가 사라지면 기록도 사라진다.",
    "source_text": "담당자가 사라지면 기록도 사라진다.",
    "keyword_ids": [
      "K01",
      "K10",
      "K03"
    ],
    "keywords": [
      "사라지다",
      "사람",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 40,
    "source_type": "인터뷰 직접인용",
    "speaker": "박종호",
    "organization": "성북문화재단",
    "perspective": "담당자 의존과 소실",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q002",
    "text": "단체가 문을 닫으면 기록이 사라지는 거예요.",
    "source_text": "단체가 문을 닫으면 기록이 사라지는 거예요.",
    "keyword_ids": [
      "K01",
      "K03",
      "K05"
    ],
    "keywords": [
      "사라지다",
      "지속",
      "자리"
    ],
    "source_book": "a",
    "pdf_page": 12,
    "source_type": "인터뷰 직접인용",
    "speaker": "남현숙",
    "organization": "금천구마을공동체지원센터",
    "perspective": "단체 해산과 분산 보관",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q003",
    "text": "팀장님이든 저든 나가는 순간 이 사업은 아무도 모르는 사업이 된다.",
    "source_text": "팀장님이든 저든 나가는 순간 이 사업은 아무도 모르는 사업이 된다.",
    "keyword_ids": [
      "K01",
      "K10",
      "K03"
    ],
    "keywords": [
      "사라지다",
      "사람",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 42,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "서울문화재단",
    "perspective": "사업 지식의 단절",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "기관 표기만 확인됨. 개인 이름을 추정하지 않음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q004",
    "text": "이걸 해서 뭐하나. 사라질텐데···.",
    "source_text": "이걸 해서 뭐하나. 사라질텐데···.",
    "keyword_ids": [
      "K01",
      "K03"
    ],
    "keywords": [
      "사라지다",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 25,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "사진아카이브연구소",
    "perspective": "지속 불안과 회의",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "긴 발언의 마지막 두 문장 연속발췌.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q005",
    "text": "저것들을 다시 되돌이킬 수가 없다.",
    "source_text": "저것들을 다시 되돌이킬 수가 없다.",
    "keyword_ids": [
      "K01",
      "K02"
    ],
    "keywords": [
      "사라지다",
      "기억"
    ],
    "source_book": "a",
    "pdf_page": 34,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "해방촌마을기록단 사례",
    "perspective": "변화의 비가역성",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "직접인용 부호가 없는 사례 설명문. 단체의 직접 발언으로 확정하지 않음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q006",
    "text": "도대체 어디까지가 기록일까?",
    "source_text": "도대체 어디까지가 기록일까?",
    "keyword_ids": [
      "K08",
      "K04"
    ],
    "keywords": [
      "기준",
      "모으다"
    ],
    "source_book": "a",
    "pdf_page": 12,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "금천구마을아카이브TF 사례",
    "perspective": "기록의 범위 질문",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "사례의 소제목 ④ 아래 설명문. 특정인의 발언이 아님.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q007",
    "text": "사실은 무가치한 게 없다. 기록물이라는 게.",
    "source_text": "사실은 무가치한 게 없다. 기록물이라는 게.",
    "keyword_ids": [
      "K08",
      "K04"
    ],
    "keywords": [
      "기준",
      "모으다"
    ],
    "source_book": "a",
    "pdf_page": 45,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "금천구마을공동체지원센터",
    "perspective": "기록의 넓은 가치",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "바로 뒤에 범위나 개념의 한정도 필요하다는 문장이 이어짐. 무제한 수집 주장으로 단정하지 않음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q008",
    "text": "자기들이 관심 있는 걸 하는데 그걸 모아보니 마을 기록이 되더라고요.",
    "source_text": "자기들이 관심 있는 걸 하는데 그걸 모아보니 마을 기록이 되더라고요.",
    "keyword_ids": [
      "K04",
      "K10",
      "K12"
    ],
    "keywords": [
      "모으다",
      "사람",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "관심에서 시작되는 기록",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q009",
    "text": "작은 조각만으로 기린 미끄럼틀이 머릿속에 그려져서 충분했다.",
    "source_text": "작은 조각만으로 기린 미끄럼틀이 머릿속에 그려져서 충분했다.",
    "keyword_ids": [
      "K02",
      "K08",
      "K09"
    ],
    "keywords": [
      "기억",
      "기준",
      "맥락"
    ],
    "source_book": "A",
    "pdf_page": 30,
    "source_type": "워크숍 메모 기명",
    "speaker": "임태원",
    "organization": "서울기록원",
    "perspective": "작은 물건의 기억 매개",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q010",
    "text": "몸으로 하는 것. 보고 듣고 말하는 것이 기록이라고 생각한다.",
    "source_text": "몸으로 하는 것. 보고 듣고 말하는 것이 기록이라고 생각한다.",
    "keyword_ids": [
      "K10",
      "K07",
      "K04"
    ],
    "keywords": [
      "사람",
      "말",
      "모으다"
    ],
    "source_book": "A",
    "pdf_page": 31,
    "source_type": "워크숍 응답 무기명",
    "speaker": "개인 미표기",
    "organization": "사업팀 워크숍",
    "perspective": "행위로서의 기록",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "해당 답변에는 개인 이름이 붙어 있지 않음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q011",
    "text": "누군가는 기록해 둬야 하지 않을까, 이 지역이 보전되어야 하지 않을까",
    "source_text": "누군가는 기록해 둬야 하지 않을까, 이 지역이 보전되어야 하지 않을까",
    "keyword_ids": [
      "K10",
      "K01",
      "K02"
    ],
    "keywords": [
      "사람",
      "사라지다",
      "기억"
    ],
    "source_book": "a",
    "pdf_page": 22,
    "source_type": "인터뷰 안의 인용구",
    "speaker": "개인 미표기",
    "organization": "매거진 충무로",
    "perspective": "기록을 시작하는 동기",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "책의 사례는 이란 편집장을 소개하지만 해당 인용 자체에는 개인 이름이 재표기되지 않음. 이란 관련 면담으로 이해하되 개인 귀속은 보수적으로 처리.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q012",
    "text": "사진도, 이야기도 없다면 누군가는 기록해야 한다.",
    "source_text": "사진도, 이야기도 없다면 누군가는 기록해야 한다.",
    "keyword_ids": [
      "K10",
      "K01",
      "K04"
    ],
    "keywords": [
      "사람",
      "사라지다",
      "모으다"
    ],
    "source_book": "a",
    "pdf_page": 34,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "해방촌마을기록단 사례",
    "perspective": "사라진 장소와 기록의 필요",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q013",
    "text": "민간에서 활동하는 기록사가 있었으면 좋겠어요.",
    "source_text": "민간에서 활동하는 기록사가 있었으면 좋겠어요.",
    "keyword_ids": [
      "K10",
      "K03",
      "K12"
    ],
    "keywords": [
      "사람",
      "지속",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 12,
    "source_type": "인터뷰 직접인용",
    "speaker": "남현숙",
    "organization": "금천구마을공동체지원센터",
    "perspective": "기록을 돕는 인력의 필요",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q014",
    "text": "동(사무소)에 있는 누군가가 받아야 하는데 다들 제 눈을 피하고 있다.",
    "source_text": "동(사무소)에 있는 누군가가 받아야 하는데 다들 제 눈을 피하고 있다.",
    "keyword_ids": [
      "K10",
      "K03"
    ],
    "keywords": [
      "사람",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 42,
    "source_type": "고민문장록 기명",
    "speaker": "최연희",
    "organization": "정말기록당 사례와 연계",
    "perspective": "이어받을 사람의 부재",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "고민문장록에는 최연희로만 표기. 단체는 사례 장의 맥락으로 연결.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q015",
    "text": "리드, 기록대상, 접촉자···. 뭘 이야기하는 건지 알기 어려워요.",
    "source_text": "리드, 기록대상, 접촉자···. 뭘 이야기하는 건지 알기 어려워요.",
    "keyword_ids": [
      "K07",
      "K12"
    ],
    "keywords": [
      "말",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "전문용어의 장벽",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "같은 내용이 A PDF32쪽 허길수 기명 메모에도 있으나 문구가 다름. 이 문구의 a판에는 개인 이름이 없음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q016",
    "text": "초등학교 고학년도 알 수 있는 수준으로.",
    "source_text": "초등학교 고학년도 알 수 있는 수준으로.",
    "keyword_ids": [
      "K07",
      "K12"
    ],
    "keywords": [
      "말",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 12,
    "source_type": "인터뷰 직접인용",
    "speaker": "남현숙",
    "organization": "금천구마을공동체지원센터",
    "perspective": "쉽게 이해되는 설명",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q017",
    "text": "'이건 내가 할 수 있는 일이 아니구나'라는 생각을 했어요.",
    "source_text": "'이건 내가 할 수 있는 일이 아니구나'라는 생각을 했어요.",
    "keyword_ids": [
      "K07",
      "K10",
      "K08"
    ],
    "keywords": [
      "말",
      "사람",
      "기준"
    ],
    "source_book": "a",
    "pdf_page": 13,
    "source_type": "인터뷰 직접인용",
    "speaker": "이성호",
    "organization": "금천IN",
    "perspective": "전문교육이 만드는 거리",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q018",
    "text": "새로운 외국어를 배운 것 같은 사업?",
    "source_text": "새로운 외국어를 배운 것 같은 사업?",
    "keyword_ids": [
      "K07",
      "K12"
    ],
    "keywords": [
      "말",
      "함께"
    ],
    "source_book": "A",
    "pdf_page": 32,
    "source_type": "워크숍 응답 무기명",
    "speaker": "개인 미표기",
    "organization": "사업팀 워크숍",
    "perspective": "서로 다른 언어를 배우는 경험",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q019",
    "text": "데이터는 스스로 말하지 않아요. 구조화 되어야 말 한다고 할 수 있어요.",
    "source_text": "데이터는 스스로 말하지 않아요. 구조화 되어야 말 한다고 할 수 있어요.",
    "keyword_ids": [
      "K07",
      "K09",
      "K06"
    ],
    "keywords": [
      "말",
      "맥락",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 16,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "디자인스튜디오203",
    "perspective": "정보를 읽히게 만드는 일",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note",
      "visual_source_check"
    ],
    "editorial_note": "숫자 203은 PDF 텍스트에서 깨져 사용자 제공 단체명과 문맥으로 보완. 시각 원본 확인 대기.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q020",
    "text": "그 사진은 그냥 어느 지역 사진일 뿐이다.",
    "source_text": "그 사진은 그냥 어느 지역 사진일 뿐이다.",
    "keyword_ids": [
      "K09",
      "K06"
    ],
    "keywords": [
      "맥락",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 15,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "디자인스튜디오203 사례",
    "perspective": "배경 정보 없는 사진",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "사례 설명문 ②에서 연속발췌. 직접인용 부호 없음.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q021",
    "text": "기록물에 대한 사전정보가 없으면 스토리가 만들어질 수 있을까요?",
    "source_text": "기록물에 대한 사전정보가 없으면 스토리가 만들어질 수 있을까요?",
    "keyword_ids": [
      "K09",
      "K06"
    ],
    "keywords": [
      "맥락",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 20,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "마을에숨어",
    "perspective": "자료 해석에 필요한 정보",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q022",
    "text": "맥락을 모르는 사람이 기록을 정리하고 기술할 수는 없으니까,",
    "source_text": "맥락을 모르는 사람이 기록을 정리하고 기술할 수는 없으니까,",
    "keyword_ids": [
      "K09",
      "K10",
      "K12"
    ],
    "keywords": [
      "맥락",
      "사람",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 32,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "창신숭인 도시재생 협동조합",
    "perspective": "기록을 아는 사람과 정리",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note"
    ],
    "editorial_note": "뒤의 시범사업 제안으로 이어지는 문장 일부. 독립 화면 사용은 보류하거나 전체 문장을 사용.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q023",
    "text": "내가 생각한 둔촌은 이것보다 더 아름다운데···.",
    "source_text": "내가 생각한 둔촌은 이것보다 더 아름다운데···.",
    "keyword_ids": [
      "K02",
      "K09"
    ],
    "keywords": [
      "기억",
      "맥락"
    ],
    "source_book": "a",
    "pdf_page": 19,
    "source_type": "사례 설명문 속 인용구",
    "speaker": "집필자 서술 안의 인용",
    "organization": "마을에숨어 사례",
    "perspective": "기억과 사진의 거리",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "개인 이름을 특정하지 않음. 생각을 서술한 문맥의 내부 인용.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q024",
    "text": "13살 아이가 겪은 5년의 동네의 기억도 시간이 지나면서 바뀌어가거든요.",
    "source_text": "13살 아이가 겪은 5년의 동네의 기억도 시간이 지나면서 바뀌어가거든요.",
    "keyword_ids": [
      "K02",
      "K10",
      "K01"
    ],
    "keywords": [
      "기억",
      "사람",
      "사라지다"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "기억의 세대와 변화",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q025",
    "text": "사라지는 기억을 빨리 수집하자는 필요가 우선시 되면 그런 기억들 또한 사라지게 될 거예요.",
    "source_text": "사라지는 기억을 빨리 수집하자는 필요가 우선시 되면 그런 기억들 또한 사라지게 될 거예요.",
    "keyword_ids": [
      "K01",
      "K02",
      "K04",
      "K08"
    ],
    "keywords": [
      "사라지다",
      "기억",
      "모으다",
      "기준"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "수집 우선순위가 놓치는 기억",
    "editorial_status": "candidate",
    "review_flags": [
      "layout_review",
      "read_editorial_note"
    ],
    "editorial_note": "직전의 아이들 기억에 관한 문장과 함께 맥락을 확인해야 함. 수집 일반에 대한 반대로 오독하지 않기.",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q026",
    "text": "마을 어른들이 직접 마을 기억을 풀어내는 순간이 가장 감동적이에요.",
    "source_text": "마을 어른들이 직접 마을 기억을 풀어내는 순간이 가장 감동적이에요.",
    "keyword_ids": [
      "K02",
      "K10",
      "K07"
    ],
    "keywords": [
      "기억",
      "사람",
      "말"
    ],
    "source_book": "a",
    "pdf_page": 36,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "주민이 기억을 이야기하는 순간",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q027",
    "text": "마을 안에서 내가 배제되지 않고 주인으로 살 수 있는 힘을 주는 것이 기록이 아닐까요?",
    "source_text": "마을 안에서 내가 배제되지 않고 주인으로 살 수 있는 힘을 주는 것이 기록이 아닐까요?",
    "keyword_ids": [
      "K11",
      "K10",
      "K05"
    ],
    "keywords": [
      "권리",
      "사람",
      "자리"
    ],
    "source_book": "a",
    "pdf_page": 33,
    "source_type": "본문 안 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "주민으로 살 수 있는 힘",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "허길수·심수림 두 사람을 소개한 면담 문맥. 어느 개인의 말인지 별도 확정하지 않음.",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q028",
    "text": "기록이 권리가 되는 거다.",
    "source_text": "기록이 권리가 되는 거다.",
    "keyword_ids": [
      "K11",
      "K05"
    ],
    "keywords": [
      "권리",
      "자리"
    ],
    "source_book": "a",
    "pdf_page": 34,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "해방촌마을기록단 사례",
    "perspective": "기록과 거주 권리",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "단체 관점의 요약 서술이며 직접인용 부호 없음.",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q029",
    "text": "행정에서 주민 참여해 기록을 만든다고 하면 주민은 옛날이야기를 해주는 소스 제공자 정도에 지나지 않아요.",
    "source_text": "행정에서 주민 참여해 기록을 만든다고 하면 주민은 옛날이야기를 해주는 소스 제공자 정도에 지나지 않아요.",
    "keyword_ids": [
      "K11",
      "K10",
      "K12"
    ],
    "keywords": [
      "권리",
      "사람",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "자료 제공자로 한정되는 주민",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "기존 문장의 조사/어순을 원문 표현으로 복원.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q030",
    "text": "항상 소비되는 대상이 아니라 기억의 주체로 서는 일이 가능해지면 좋겠어요.",
    "source_text": "항상 소비되는 대상이 아니라 기억의 주체로 서는 일이 가능해지면 좋겠어요.",
    "keyword_ids": [
      "K11",
      "K02",
      "K10"
    ],
    "keywords": [
      "권리",
      "기억",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 36,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "기억의 주체로 서기",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q031",
    "text": "‘조건 없는 수장고’가 아닐까요?",
    "source_text": "‘조건 없는 수장고’가 아닐까요?",
    "keyword_ids": [
      "K05",
      "K11"
    ],
    "keywords": [
      "자리",
      "권리"
    ],
    "source_book": "a",
    "pdf_page": 25,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "사진아카이브연구소",
    "perspective": "보관 공간에 대한 기대",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note"
    ],
    "editorial_note": "앞 문장의 서울기록원에 기대하는 점에 이어지는 질문. 단독 표시 때 맥락 보완 권장.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q032",
    "text": "한 자리에서 볼 수 있는 마을기록관이 필요해요.",
    "source_text": "한 자리에서 볼 수 있는 마을기록관이 필요해요.",
    "keyword_ids": [
      "K05",
      "K06",
      "K12"
    ],
    "keywords": [
      "자리",
      "쓰다",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 13,
    "source_type": "인터뷰 직접인용",
    "speaker": "오현애",
    "organization": "마을인교육",
    "perspective": "함께 볼 수 있는 장소",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q033",
    "text": "재건축조합과 관리사무소에 있던 유물들은 보존할 의지가 없어 서울기록원이 이관해 관리를 했으면 좋겠어요.",
    "source_text": "재건축조합과 관리사무소에 있던 유물들은 보존할 의지가 없어 서울기록원이 이관해 관리를 했으면 좋겠어요.",
    "keyword_ids": [
      "K05",
      "K03",
      "K01"
    ],
    "keywords": [
      "자리",
      "지속",
      "사라지다"
    ],
    "source_book": "a",
    "pdf_page": 20,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "마을에숨어",
    "perspective": "보존의 책임과 이관",
    "editorial_status": "candidate",
    "review_flags": [
      "layout_review",
      "read_editorial_note"
    ],
    "editorial_note": "주어를 생략한 기존 발췌 대신 전체 문장 후보를 보존. 발언의 대상과 문맥을 함께 확인.",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q034",
    "text": "그런데 밴드는 지난 자료의 아카이빙이 안되고, 자료의 용량이 축소되면서 나중에 활용하기가 어렵거든요.",
    "source_text": "그런데 밴드는 지난 자료의 아카이빙이 안되고, 자료의 용량이 축소되면서 나중에 활용하기가 어렵거든요.",
    "keyword_ids": [
      "K05",
      "K06",
      "K01"
    ],
    "keywords": [
      "자리",
      "쓰다",
      "사라지다"
    ],
    "source_book": "a",
    "pdf_page": 12,
    "source_type": "인터뷰 직접인용",
    "speaker": "남현숙",
    "organization": "금천구마을공동체지원센터",
    "perspective": "편리한 공유와 장기 이용의 차이",
    "editorial_status": "candidate",
    "review_flags": [
      "layout_review",
      "read_editorial_note"
    ],
    "editorial_note": "기존의 미완결 구절을 전체 문장으로 복원.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q035",
    "text": "동네는 관계망이에요.",
    "source_text": "동네는 관계망이에요.",
    "keyword_ids": [
      "K12",
      "K10",
      "K05"
    ],
    "keywords": [
      "함께",
      "사람",
      "자리"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "관계망으로서의 동네",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q036",
    "text": "기록을 모두의 자산으로 인식하고 모두가 누리는 것에 대해 합의부터 해야해요.",
    "source_text": "기록을 모두의 자산으로 인식하고 모두가 누리는 것에 대해 합의부터 해야해요.",
    "keyword_ids": [
      "K12",
      "K11",
      "K06"
    ],
    "keywords": [
      "함께",
      "권리",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "공유의 전제인 합의",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q037",
    "text": "마치 주치의처럼 치료해주는 일이요.",
    "source_text": "마치 주치의처럼 치료해주는 일이요.",
    "keyword_ids": [
      "K12",
      "K03",
      "K10"
    ],
    "keywords": [
      "함께",
      "지속",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "맞춤형으로 이어가는 지원",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note"
    ],
    "editorial_note": "단독으로는 대상이 불명확. Q068의 지원 맥락과 함께 사용 권장.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q038",
    "text": "그래서 우리는 관계를 수집한다.",
    "source_text": "그래서 우리는 관계를 수집한다.",
    "keyword_ids": [
      "K04",
      "K12",
      "K10"
    ],
    "keywords": [
      "모으다",
      "함께",
      "사람"
    ],
    "source_book": "A",
    "pdf_page": 5,
    "source_type": "서문 기명기관",
    "speaker": "서울기록원",
    "organization": "서울기록원",
    "perspective": "관계 중심의 수집",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q039",
    "text": "기록을 수집하는 것이 아니라 기록이 만들어지는 배경에 주목했다.",
    "source_text": "기록을 수집하는 것이 아니라 기록이 만들어지는 배경에 주목했다.",
    "keyword_ids": [
      "K04",
      "K09"
    ],
    "keywords": [
      "모으다",
      "맥락"
    ],
    "source_book": "A",
    "pdf_page": 5,
    "source_type": "서문 기명기관",
    "speaker": "서울기록원",
    "organization": "서울기록원",
    "perspective": "결과물에서 생산 배경으로",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q040",
    "text": "우리가 가져오기만 한다면 그 맥락을 온전히 보여주기가 어렵기 때문이다.",
    "source_text": "우리가 가져오기만 한다면 그 맥락을 온전히 보여주기가 어렵기 때문이다.",
    "keyword_ids": [
      "K04",
      "K09",
      "K05"
    ],
    "keywords": [
      "모으다",
      "맥락",
      "자리"
    ],
    "source_book": "A",
    "pdf_page": 5,
    "source_type": "서문 기명기관",
    "speaker": "서울기록원",
    "organization": "서울기록원",
    "perspective": "이관하면서 잃을 수 있는 맥락",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q041",
    "text": "무작정 아무 기준 없이 모아도 될까?",
    "source_text": "무작정 아무 기준 없이 모아도 될까?",
    "keyword_ids": [
      "K08",
      "K04"
    ],
    "keywords": [
      "기준",
      "모으다"
    ],
    "source_book": "A",
    "pdf_page": 31,
    "source_type": "워크숍 응답 무기명",
    "speaker": "개인 미표기",
    "organization": "사업팀 워크숍",
    "perspective": "수집 기준의 망설임",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q042",
    "text": "그걸 어디에 보관하지?",
    "source_text": "그걸 어디에 보관하지?",
    "keyword_ids": [
      "K05",
      "K04"
    ],
    "keywords": [
      "자리",
      "모으다"
    ],
    "source_book": "A",
    "pdf_page": 31,
    "source_type": "워크숍 응답 무기명",
    "speaker": "개인 미표기",
    "organization": "사업팀 워크숍",
    "perspective": "보관 가능성의 질문",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note"
    ],
    "editorial_note": "앞의 기록 수집 질문에 이어지는 말. 단독 사용 시 맥락 필요.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q043",
    "text": "규정하려고 하지 않는 게 더 중요하고, 정의되지 않는 것이 매력이다.",
    "source_text": "규정하려고 하지 않는 게 더 중요하고, 정의되지 않는 것이 매력이다.",
    "keyword_ids": [
      "K08",
      "K07"
    ],
    "keywords": [
      "기준",
      "말"
    ],
    "source_book": "A",
    "pdf_page": 31,
    "source_type": "워크숍 응답 무기명",
    "speaker": "개인 미표기",
    "organization": "사업팀 워크숍",
    "perspective": "정의의 개방성",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q044",
    "text": "우리에게 하나의 매뉴얼은 없다. 오로지 n개의 매뉴얼만 있을 뿐.",
    "source_text": "우리에게 하나의 매뉴얼은 없다. 오로지 n개의 매뉴얼만 있을 뿐.",
    "keyword_ids": [
      "K08",
      "K09",
      "K12"
    ],
    "keywords": [
      "기준",
      "맥락",
      "함께"
    ],
    "source_book": "A",
    "pdf_page": 38,
    "source_type": "사업 과정 설명문",
    "speaker": "집필자 서술",
    "organization": "기억발전소 / 사업팀 집필",
    "perspective": "여러 기준의 공존",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q045",
    "text": "본인이 직접 경험할 때 무엇을 기록할지가 명확해진다.",
    "source_text": "본인이 직접 경험할 때 무엇을 기록할지가 명확해진다.",
    "keyword_ids": [
      "K10",
      "K09",
      "K08"
    ],
    "keywords": [
      "사람",
      "맥락",
      "기준"
    ],
    "source_book": "A",
    "pdf_page": 39,
    "source_type": "기명 자문 메모",
    "speaker": "이현정",
    "organization": "자문위원",
    "perspective": "참여와 경험을 통한 판단",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q046",
    "text": "기록은 혼자 할 수 있는 일이 아님을 다시 한 번 실감했다.",
    "source_text": "기록은 혼자 할 수 있는 일이 아님을 다시 한 번 실감했다.",
    "keyword_ids": [
      "K12",
      "K10"
    ],
    "keywords": [
      "함께",
      "사람"
    ],
    "source_book": "A",
    "pdf_page": 41,
    "source_type": "사업 과정 설명문",
    "speaker": "집필자 서술",
    "organization": "기억발전소 / 사업팀 집필",
    "perspective": "협력의 필요",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q047",
    "text": "네트워크에 꼭 껴야할까요?",
    "source_text": "네트워크에 꼭 껴야할까요?",
    "keyword_ids": [
      "K12",
      "K03"
    ],
    "keywords": [
      "함께",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 20,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "마을에숨어",
    "perspective": "협력에 참여할 이유를 묻기",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q048",
    "text": "마을기록은 누구 한 사람의 것이 아니에요.",
    "source_text": "마을기록은 누구 한 사람의 것이 아니에요.",
    "keyword_ids": [
      "K11",
      "K12",
      "K10"
    ],
    "keywords": [
      "권리",
      "함께",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "기록의 공동성",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q049",
    "text": "아직 실험하는 단계이고 아카이브가 뭔지 잘 모르지만 일단 해보는 거예요.",
    "source_text": "아직 실험하는 단계이고 아카이브가 뭔지 잘 모르지만 일단 해보는 거예요.",
    "keyword_ids": [
      "K08",
      "K04",
      "K07"
    ],
    "keywords": [
      "기준",
      "모으다",
      "말"
    ],
    "source_book": "a",
    "pdf_page": 29,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "정말기록당",
    "perspective": "정의보다 먼저 하는 실천",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q050",
    "text": "기준과 원칙이 항상 고민이죠.",
    "source_text": "기준과 원칙이 항상 고민이죠.",
    "keyword_ids": [
      "K08",
      "K12"
    ],
    "keywords": [
      "기준",
      "함께"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "기준에 대한 도움 요청",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q051",
    "text": "기록단은 기준이 없는 대신 자율성이라는 장점을 가지고 있는데 때로 그 장점이 단점이 되기도 하는 것 같아요.",
    "source_text": "기록단은 기준이 없는 대신 자율성이라는 장점을 가지고 있는데 때로 그 장점이 단점이 되기도 하는 것 같아요.",
    "keyword_ids": [
      "K08",
      "K11"
    ],
    "keywords": [
      "기준",
      "권리"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "자율성과 판단의 어려움",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q052",
    "text": "항상 기록의 대상, 개체가 되던 마을 주민에게 주인공의 자리를 만들어주는 일이 필요하다고 생각해요.",
    "source_text": "항상 기록의 대상, 개체가 되던 마을 주민에게 주인공의 자리를 만들어주는 일이 필요하다고 생각해요.",
    "keyword_ids": [
      "K10",
      "K05",
      "K11"
    ],
    "keywords": [
      "사람",
      "자리",
      "권리"
    ],
    "source_book": "a",
    "pdf_page": 36,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "대상에서 주인공으로",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q053",
    "text": "개인이 양질의 보관 조건을 유지하기란 어려운 일이니까요.",
    "source_text": "개인이 양질의 보관 조건을 유지하기란 어려운 일이니까요.",
    "keyword_ids": [
      "K05",
      "K03",
      "K10"
    ],
    "keywords": [
      "자리",
      "지속",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 25,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "사진아카이브연구소",
    "perspective": "개인 보관의 한계",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q054",
    "text": "이렇게 저렇게 사라지는 중요한 자료가 많을 겁니다. 아무런 대책 없이요.",
    "source_text": "이렇게 저렇게 사라지는 중요한 자료가 많을 겁니다. 아무런 대책 없이요.",
    "keyword_ids": [
      "K01",
      "K03",
      "K05"
    ],
    "keywords": [
      "사라지다",
      "지속",
      "자리"
    ],
    "source_book": "a",
    "pdf_page": 25,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "사진아카이브연구소",
    "perspective": "보존 지원이 필요한 이유",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q055",
    "text": "기록을 정리한다는 건 사실은 일거리를 하나 만들어야 하는 것이니까.",
    "source_text": "기록을 정리한다는 건 사실은 일거리를 하나 만들어야 하는 것이니까.",
    "keyword_ids": [
      "K03",
      "K10",
      "K08"
    ],
    "keywords": [
      "지속",
      "사람",
      "기준"
    ],
    "source_book": "a",
    "pdf_page": 32,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "창신숭인 도시재생 협동조합",
    "perspective": "정리의 노동",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q056",
    "text": "기본적으로는 동기부여의 문제인 것 같아요.",
    "source_text": "기본적으로는 동기부여의 문제인 것 같아요.",
    "keyword_ids": [
      "K03",
      "K10",
      "K06"
    ],
    "keywords": [
      "지속",
      "사람",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 32,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "창신숭인 도시재생 협동조합",
    "perspective": "기록을 계속할 이유",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q057",
    "text": "취지는 좋지만 참여할 수 있을지는 미지수예요.",
    "source_text": "취지는 좋지만 참여할 수 있을지는 미지수예요.",
    "keyword_ids": [
      "K12",
      "K11",
      "K03"
    ],
    "keywords": [
      "함께",
      "권리",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 32,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "창신숭인 도시재생 협동조합",
    "perspective": "공개와 참여의 망설임",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "주민들이 공개를 불편해할 수 있다는 앞 문장이 있음. 협력 일반의 거절로 축약하지 않기.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q058",
    "text": "최선을 다해서 누가 보던 폴더를 열면 전후 사정, 영수증 어떻게 썼는지 알 수 있게 인수인계용으로 따로 정리를 해서 둘 예정이다.",
    "source_text": "최선을 다해서 누가 보던 폴더를 열면 전후 사정, 영수증 어떻게 썼는지 알 수 있게 인수인계용으로 따로 정리를 해서 둘 예정이다.",
    "keyword_ids": [
      "K03",
      "K09",
      "K10"
    ],
    "keywords": [
      "지속",
      "맥락",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 42,
    "source_type": "고민문장록 기명",
    "speaker": "최연희",
    "organization": "정말기록당 사례와 연계",
    "perspective": "다음 사람에게 전하는 기록",
    "editorial_status": "candidate",
    "review_flags": [
      "layout_review"
    ],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q059",
    "text": "누군가에게는 공익성이 있지만, 누군가에게는 타겟이 되는 자료가 될 수 있다.",
    "source_text": "누군가에게는 공익성이 있지만, 누군가에게는 타겟이 되는 자료가 될 수 있다.",
    "keyword_ids": [
      "K11",
      "K06",
      "K10"
    ],
    "keywords": [
      "권리",
      "쓰다",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 44,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "금천문화재단",
    "perspective": "공개와 공익의 양면성",
    "editorial_status": "candidate",
    "review_flags": [
      "read_editorial_note"
    ],
    "editorial_note": "오탈자나 의미를 임의로 바꾸지 않은 연속발췌.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q060",
    "text": "동의를 얻지 않고 넘길 수 있는 것인지 확인이 필요하다.",
    "source_text": "동의를 얻지 않고 넘길 수 있는 것인지 확인이 필요하다.",
    "keyword_ids": [
      "K11",
      "K12",
      "K06"
    ],
    "keywords": [
      "권리",
      "함께",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 44,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "창신숭인도시재생협동조합",
    "perspective": "자료 제공의 동의",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q061",
    "text": "기록까지는 여력이 없다.",
    "source_text": "기록까지는 여력이 없다.",
    "keyword_ids": [
      "K03",
      "K10"
    ],
    "keywords": [
      "지속",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 45,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "창신숭인도시재생협동조합",
    "perspective": "기록 노동을 감당할 여력",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q062",
    "text": "조직체 소수의 결정에 따라. 내 자료가 영원히 할 만큼 가치가 있는지 정해질 수 있을까?",
    "source_text": "조직체 소수의 결정에 따라. 내 자료가 영원히 할 만큼 가치가 있는지 정해질 수 있을까?",
    "keyword_ids": [
      "K08",
      "K11"
    ],
    "keywords": [
      "기준",
      "권리"
    ],
    "source_book": "a",
    "pdf_page": 45,
    "source_type": "고민문장록 기관표기",
    "speaker": "개인 미표기",
    "organization": "금천구마을공동체지원센터",
    "perspective": "가치를 결정하는 사람",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note",
      "visual_source_check"
    ],
    "editorial_note": "원문의 영원히 할 만큼 표현 그대로. 문장 어색함 때문에 화면 채택 보류.",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q063",
    "text": "미래를 위해 남겨지는 것만이 기록의 목표가 아니라고 생각합니다.",
    "source_text": "미래를 위해 남겨지는 것만이 기록의 목표가 아니라고 생각합니다.",
    "keyword_ids": [
      "K06",
      "K02",
      "K03"
    ],
    "keywords": [
      "쓰다",
      "기억",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 16,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "디자인스튜디오203",
    "perspective": "현재의 이용을 위한 기록",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q064",
    "text": "모니터로 봐라. 검색해서 봐라. 이러는 게 아니라 더 많은 것을 접하게 해줘야 한다는 거죠.",
    "source_text": "모니터로 봐라. 검색해서 봐라. 이러는 게 아니라 더 많은 것을 접하게 해줘야 한다는 거죠.",
    "keyword_ids": [
      "K06",
      "K05",
      "K10"
    ],
    "keywords": [
      "쓰다",
      "자리",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 16,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "디자인스튜디오203",
    "perspective": "화면을 넘어선 접촉",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q065",
    "text": "서버관리를 멈추고, 전원을 끄는 순간 디지털은 흔적도 없이 사라지게 된다.",
    "source_text": "서버관리를 멈추고, 전원을 끄는 순간 디지털은 흔적도 없이 사라지게 된다.",
    "keyword_ids": [
      "K01",
      "K05",
      "K03"
    ],
    "keywords": [
      "사라지다",
      "자리",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 24,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "사진아카이브연구소 사례",
    "perspective": "디지털 보존의 조건",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q066",
    "text": "이처럼 같은 사진 한 장도 분야마다 다르게 읽혀진다.",
    "source_text": "이처럼 같은 사진 한 장도 분야마다 다르게 읽혀진다.",
    "keyword_ids": [
      "K09",
      "K06",
      "K08"
    ],
    "keywords": [
      "맥락",
      "쓰다",
      "기준"
    ],
    "source_book": "a",
    "pdf_page": 24,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "사진아카이브연구소 사례",
    "perspective": "해석의 복수성",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q067",
    "text": "아카이브는 한번 만들어서 끝나는 게 아니다.",
    "source_text": "아카이브는 한번 만들어서 끝나는 게 아니다.",
    "keyword_ids": [
      "K03",
      "K06"
    ],
    "keywords": [
      "지속",
      "쓰다"
    ],
    "source_book": "a",
    "pdf_page": 23,
    "source_type": "사례 설명문",
    "speaker": "집필자 서술",
    "organization": "사진아카이브연구소 사례",
    "perspective": "구축 이후의 일",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q068",
    "text": "지원을 통해서 계속 같이 갈 수 있는 것.",
    "source_text": "지원을 통해서 계속 같이 갈 수 있는 것.",
    "keyword_ids": [
      "K12",
      "K03"
    ],
    "keywords": [
      "함께",
      "지속"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "계속 함께하는 지원",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q069",
    "text": "저는 재개발을 무조건 반대하는 게 아니에요.",
    "source_text": "저는 재개발을 무조건 반대하는 게 아니에요.",
    "keyword_ids": [
      "K01",
      "K02",
      "K08"
    ],
    "keywords": [
      "사라지다",
      "기억",
      "기준"
    ],
    "source_book": "a",
    "pdf_page": 22,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "매거진 충무로",
    "perspective": "보존을 단순한 변화 반대로 보지 않기",
    "editorial_status": "candidate",
    "review_flags": [
      "context_review",
      "read_editorial_note"
    ],
    "editorial_note": "바로 뒤의 보존 이유를 함께 생각하자는 발언과 함께 검토. 단독 화면 채택 보류.",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q070",
    "text": "결과적으로 우리가 한 일은 서로 다른 언어를 쓰는 사람들을 만나며 그 차이를 발견하고, 통역하고, 연결하는 일이었다.",
    "source_text": "결과적으로 우리가 한 일은 서로 다른 언어를 쓰는 사람들을 만나며 그 차이를 발견하고, 통역하고, 연결하는 일이었다.",
    "keyword_ids": [
      "K07",
      "K10",
      "K12"
    ],
    "keywords": [
      "말",
      "사람",
      "함께"
    ],
    "source_book": "A",
    "pdf_page": 6,
    "source_type": "사업 회고 서문",
    "speaker": "기억발전소",
    "organization": "기억발전소",
    "perspective": "차이를 발견하고 번역하는 협력",
    "editorial_status": "candidate",
    "review_flags": [
      "layout_review"
    ],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q071",
    "text": "우리가 기관에서 생각한 것만큼의 여력이 되는 것 같지도 않아요.",
    "source_text": "우리가 기관에서 생각한 것만큼의 여력이 되는 것 같지도 않아요.",
    "keyword_ids": [
      "K03",
      "K12",
      "K10"
    ],
    "keywords": [
      "지속",
      "함께",
      "사람"
    ],
    "source_book": "a",
    "pdf_page": 20,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "마을에숨어",
    "perspective": "기대와 현장의 여력 차이",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 열흐름 재구성 대조(공백·인용부호 정규화)",
    "prototype_eligible": true
  },
  {
    "id": "Q072",
    "text": "자립적으로 지속할 수 있는 바탕을 만들어주는 게 돈보다 더 중요한 거 같아요.",
    "source_text": "자립적으로 지속할 수 있는 바탕을 만들어주는 게 돈보다 더 중요한 거 같아요.",
    "keyword_ids": [
      "K03",
      "K12",
      "K11"
    ],
    "keywords": [
      "지속",
      "함께",
      "권리"
    ],
    "source_book": "a",
    "pdf_page": 35,
    "source_type": "인터뷰 직접인용",
    "speaker": "개인 미표기",
    "organization": "해방촌마을기록단",
    "perspective": "비용을 넘어선 지속 기반",
    "editorial_status": "candidate",
    "review_flags": [],
    "editorial_note": "",
    "text_check": "텍스트 본문 일치(공백·인용부호 정규화)",
    "prototype_eligible": true
  }
];
window.ARCHIVE_TOPIC_CONFIG = [
  {
    "id": "K01",
    "label": "사라지다",
    "group": "시간과 변화",
    "color": "#F25452"
  },
  {
    "id": "K02",
    "label": "기억",
    "group": "시간과 변화",
    "color": "#7362F3"
  },
  {
    "id": "K03",
    "label": "지속",
    "group": "시간과 변화",
    "color": "#C8F300"
  },
  {
    "id": "K04",
    "label": "모으다",
    "group": "기록을 다루는 일",
    "color": "#02AB51"
  },
  {
    "id": "K05",
    "label": "자리",
    "group": "기록을 다루는 일",
    "color": "#00C7F3"
  },
  {
    "id": "K06",
    "label": "쓰다",
    "group": "기록을 다루는 일",
    "color": "#3472E8"
  },
  {
    "id": "K07",
    "label": "말",
    "group": "이해하고 판단하는 일",
    "color": "#E48EF5"
  },
  {
    "id": "K08",
    "label": "기준",
    "group": "이해하고 판단하는 일",
    "color": "#90552B"
  },
  {
    "id": "K09",
    "label": "맥락",
    "group": "이해하고 판단하는 일",
    "color": "#F28B32"
  },
  {
    "id": "K10",
    "label": "사람",
    "group": "사람과 관계",
    "color": "#00A6A6"
  },
  {
    "id": "K11",
    "label": "권리",
    "group": "사람과 관계",
    "color": "#E34D98"
  },
  {
    "id": "K12",
    "label": "함께",
    "group": "사람과 관계",
    "color": "#E9B62E"
  }
];

window.ARCHIVE_TOPICS = window.ARCHIVE_TOPIC_CONFIG.map(topic => ({
  ...topic,
  quotes: window.ARCHIVE_QUOTE_CANDIDATES.filter(quote =>
    quote.prototype_eligible && quote.keyword_ids.includes(topic.id)
  )
}));
