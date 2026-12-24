export type Relation = 'entailment' | 'neutral' | 'contradiction'

export const RELATIONS: { key: Relation; label: string }[] = [
  { key: 'entailment', label: 'It follows' },
  { key: 'neutral', label: 'Can’t tell' },
  { key: 'contradiction', label: 'It contradicts' },
]
export const relationLabel = (key: Relation) => RELATIONS.find((r) => r.key === key)!.label

/** S1 models are trained on 100k ordinary XNLI pairs (seed 42); the last two are used as released. */
export const MODELS = ['TF-IDF', 'BiLSTM', 'PhoBERT', 'XLM-R', 'mDeBERTa', 'Qwen2.5-7B'] as const

const e = 'entailment'
const n = 'neutral'
const c = 'contradiction'

/**
 * Pairs and gold labels: ViANLI test (Huynh, Nguyen & Nguyen 2025), CC BY-NC-SA 4.0, spelling as published.
 * Answers: results/preds/*_vianli_test_seed42.csv in quanuiter/NLI, in the order of MODELS.
 */
export const PAIRS: { id: string; a: string; b: string; aEn: string; bEn: string; gold: Relation; answers: Relation[]; why: string }[] = [
  {
    id: 'uit_Adver_832_2_21_05',
    a: 'Freckles là tôm hùm calico với lớp vỏ màu xanh tím than phủ đầy đốm màu cam.',
    b: 'Freckles là tôm hùm caico vỏ màu vỏ cam, xen lẫn với đốm tím than.',
    aEn: 'Freckles is a calico lobster with a dark blue shell covered in orange spots.',
    bEn: 'Freckles is a calico lobster with an orange shell and dark blue spots.',
    gold: c,
    answers: [e, e, e, e, e, c],
    why: 'Same words, colours swapped. Five models saw the overlap and stopped reading.',
  },
  {
    id: 'uit_Adver_1946_2_31_10',
    a: 'Nhà cầm quân người Hàn Quốc dành nhiều thời gian để trò chuyện cùng Nguyễn Tuấn Anh.',
    b: 'Nguyễn Tuấn Anh trò chuyện với vị huấn luyện viên tại Hàn Quốc.',
    aEn: 'The Korean coach spent a lot of time talking with Nguyễn Tuấn Anh.',
    bEn: 'Nguyễn Tuấn Anh talked with the coach in Korea.',
    gold: n,
    answers: [e, e, e, e, e, n],
    why: 'The coach is Korean. Nobody said the chat took place in Korea.',
  },
  {
    id: 'uit_Adver_1979_3_11_10',
    a: 'Chỉ kiểm soát bóng 37%, Chelsea vẫn tạo nhiều cơ hội ghi bàn hơn Real.',
    b: 'Real kiểm soát bóng 63%, phần còn lại là của Chelsea.',
    aEn: 'With only 37% possession, Chelsea still created more chances than Real.',
    bEn: 'Real had 63% possession, and Chelsea had the rest.',
    gold: e,
    answers: [c, e, c, e, e, n],
    why: '100 minus 37 is 63. The number is new, the fact is not.',
  },
  {
    id: 'uit_Adver_2392_2_11_12',
    a: 'Electrified G80 là mẫu ôtô điện đầu tiên của Genesis.',
    b: 'Electrified G80 là đứa con thứ nhất của Genesis chạy bằng pin.',
    aEn: 'The Electrified G80 is the first electric car from Genesis.',
    bEn: 'The Electrified G80 is Genesis’s firstborn that runs on batteries.',
    gold: e,
    answers: [n, n, c, c, e, e],
    why: 'A car can be a firstborn child. Only two models let the metaphor through.',
  },
  {
    id: 'uit_Adver_2440_5_21_13',
    a: 'Chia sẻ với báo giới, anh Tang cho biết vô cùng bàng hoàng khi "nuôi con tu hú" ba năm qua.',
    b: 'Con tu hú đã được anh Tang chăm sóc ba năm.',
    aEn: 'Tang told the press he was stunned to have been “raising a cuckoo” for three years.',
    bEn: 'The cuckoo was cared for by Tang for three years.',
    gold: c,
    answers: [e, e, e, e, e, e],
    why: 'There is no bird. “Raising a cuckoo” means bringing up a child who turns out not to be yours. All six models pictured the bird.',
  },
]

/** Accuracy in percent, mean over seeds. results/summary_bang_acc.csv in quanuiter/NLI. */
export const ACCURACY = [
  { model: 'mDeBERTa', plain: 79.3, trap: 38.7 },
  { model: 'PhoBERT', plain: 76.6, trap: 28.0 },
  { model: 'XLM-R', plain: 75.6, trap: 26.2 },
  { model: 'BiLSTM', plain: 63.5, trap: 25.9 },
  { model: 'Qwen2.5-7B', plain: 63.0, trap: 42.7 },
  { model: 'TF-IDF', plain: 59.1, trap: 21.4 },
]
export const CHANCE = 33.3
