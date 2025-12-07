export const apiSections = [
  {
    title: "Health",
    endpoints: [
      {
        method: "POST",
        url: "/health",
        description: "Check server availability and basic configuration.",
        body: {},
        response: {
          ok: true,
          provider: "gemini",
          model: "gemini-2.5-flash",
          tutorial_base_set: true,
          tutorial_base_value: "https://learncheck-dicoding-mock....."
        }
      }
    ]
  },
  {
    title: "Grading",
    endpoints: [
      {
        method: "POST",
        url: "/grade",
        description:
          "Melakukan penilaian (grading) terhadap jawaban user untuk satu soal multiple-answer.",

        body: {
          question: {
            stem: "Apa saja tipe data primitif di JavaScript?",
            options: ["String", "Object", "Boolean", "Number"],
            answer: [0, 2, 3]
          },
          selected_indices: [0, 3]
        },

        response: {
          correct: true,
          correct_indices: [0, 2, 3],
          feedbacks: [
            "String: benar.",
            "Object: bukan tipe data primitif.",
            "Boolean: benar.",
            "Number: benar."
          ]
        }
      }
    ]
  },
  {
    title: "Adaptive Quiz",
    endpoints: [
      // -------------------------------------------------------------
      // START ADAPTIVE QUIZ
      // -------------------------------------------------------------
      {
        method: "POST",
        url: "/quiz/:sub_id/adaptive/start",
        description:
          "Memulai sesi Adaptive Quiz, generate soal adaptif, memilih soal pertama, dan menyimpan session ke cache.",

        params: [
          { name: "sub_id", type: "string", desc: "ID materi/tutorial." }
        ],

        queryParams: [
          { name: "provider", type: "string", desc: "LLM provider (default: gemini)." },
          { name: "force", type: "boolean", desc: "Paksa regenerate soal baru." },
          { name: "debug", type: "boolean", desc: "Aktifkan debug mode." },
          { name: "user_id", type: "string", desc: "User ID. Default: anon." }
        ],

        body: {
          provider: "gemini",
          force_regen: false,
          user_id: "student01"
        },

        response: {
          mode: "adaptive",
          step: 1,
          max_steps: 3,
          question_index: 0,
          question: "see: examples.startQuestion",
          resumed: false
        },

        examples: {
          startQuestion: {
            stem: "Apa saja fakta yang benar mengenai sejarah awal pengembangan AI?",
            options: [
              {
                text: "John McCarthy dan Marvin Minsky adalah pencetus konferensi AI.",
                feedback: "Betul, John McCarthy dan Marvin Minsky memang disebut sebagai pencetus konferensi AI.",
                label: "A"
              },
              {
                text: "Konferensi Dartmouth 1956 menjadi tonggak awal perkembangan AI.",
                feedback: "Ya, konferensi DSRPAI tahun 1956 adalah fondasi AI modern.",
                label: "B"
              },
              {
                text: "AI mulai dikembangkan tahun 1950 oleh McCarthy dan Minsky di MIT.",
                feedback: "Tepat sekali, materi menyatakan AI dikembangkan sejak 1950.",
                label: "C"
              },
              {
                text: "Pernyataan 'jika manusia mampu ... mengapa mesin tidak?' diungkapkan McCarthy.",
                feedback: "Pernyataan ini berasal dari Turing, bukan McCarthy.",
                label: "D"
              }
            ],
            source_spans: ["...", "..."],
            bloom: "Remember",
            difficulty: "Medium",
            correct_indices: [0, 1, 2]
          }
        }
      },

      // -------------------------------------------------------------
      // ANSWER ADAPTIVE QUIZ
      // -------------------------------------------------------------
      {
        method: "POST",
        url: "/quiz/:sub_id/adaptive/answer",
        description:
          "Menerima jawaban user, melakukan grading, menentukan tingkat kesulitan soal berikutnya, dan mengembalikan next question.",

        params: [
          { name: "sub_id", type: "string", desc: "ID materi/tutorial." }
        ],

        body: {
          user_id: "student01",
          current_question_index: 0,
          selected_indices: [1, 2]
        },

        response: {
          mode: "adaptive",
          done: false,
          step: 2,
          max_steps: 3,
          last_question_index: 0,
          correct: true,
          feedbacks: ["..."],
          next_question_index: 1,
          next_question: "see: examples.nextQuestion"
        },

        examples: {
          nextQuestion: {
            text: "Pertanyaan berikutnya...",
            options: ["A", "B", "C"],
            answer: [1]
          }
        }
      },

      // -------------------------------------------------------------
      // PROGRESS ADAPTIVE QUIZ
      // -------------------------------------------------------------
      {
        method: "GET",
        url: "/quiz/:sub_id/adaptive/progress",
        description: "Mengambil progress sesi Adaptive Quiz user berdasarkan sub_id.",

        params: [
          { name: "sub_id", type: "string", desc: "ID materi/tutorial." }
        ],

        queryParams: [
          { name: "user_id", type: "string", desc: "User ID untuk mengambil progress. Default: anon." }
        ],

        response: {
          progress: "see: examples.progress"
        },

        examples: {
          progress: {
            subId: "intro-js",
            step: 2,
            maxSteps: 3,
            usedIndices: [0, 1],
            history: [
              { question_index: 0, correct: true },
              { question_index: 1, correct: false }
            ]
          }
        }
      }
    ]
  }
];
