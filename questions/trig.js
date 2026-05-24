export const trigQuestions = [

  // ===== ง่าย =====

  {
    question:'sin 90° มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      '-1',
      '1/2'
    ],
    answer:1,
    explanation:
    'จากวงกลมหนึ่งหน่วย ค่า sin 90° = 1'
  },

  {
    question:'cos 0° มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      '-1',
      '1/2'
    ],
    answer:1,
    explanation:
    'จากวงกลมหนึ่งหน่วย ค่า cos 0° = 1'
  },

  {
    question:'tan 45° มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      '√2',
      '2'
    ],
    answer:1,
    explanation:
    'tan 45° = 1 เพราะ sin45° และ cos45° มีค่าเท่ากัน'
  },

  {
    question:'ข้อใดคือสูตรพีทาโกรัส?',
    choices:[
      'a+b=c',
      'a²+b²=c²',
      'ab=c',
      'a²-b²=c²'
    ],
    answer:1,
    explanation:
    'สูตรพีทาโกรัสคือ a²+b²=c² ใช้กับสามเหลี่ยมมุมฉาก'
  },

  {
    question:'sin θ = ด้านใด / ด้านใด ?',
    choices:[
      'ประชิด / ฉาก',
      'ตรงข้าม / ฉาก',
      'ฉาก / ตรงข้าม',
      'ประชิด / ตรงข้าม'
    ],
    answer:1,
    explanation:
    'sinθ = ด้านตรงข้าม ÷ ด้านตรงข้ามมุมฉาก'
  },

  // ===== กลาง =====

  {
    question:'cos 60° มีค่าเท่าใด?',
    choices:[
      '0',
      '1/2',
      '√2/2',
      '1'
    ],
    answer:1,
    explanation:
    'ค่ามาตรฐานของ cos60° คือ 1/2'
  },

  {
    question:'sin 30° มีค่าเท่าใด?',
    choices:[
      '1/2',
      '√2/2',
      '√3/2',
      '1'
    ],
    answer:0,
    explanation:
    'ค่ามาตรฐานของ sin30° คือ 1/2'
  },

  {
    question:'tan 0° มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      'ไม่กำหนด',
      '-1'
    ],
    answer:0,
    explanation:
    'tan0° = sin0° ÷ cos0° = 0 ÷ 1 = 0'
  },

  {
    question:'cos 90° มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      '-1',
      '1/2'
    ],
    answer:0,
    explanation:
    'จากวงกลมหนึ่งหน่วย ค่า cos90° = 0'
  },

  {
    question:'sin²θ + cos²θ มีค่าเท่าใด?',
    choices:[
      '0',
      '1',
      '2',
      'θ'
    ],
    answer:1,
    explanation:
    'อัตลักษณ์ตรีโกณมิติพื้นฐานคือ sin²θ + cos²θ = 1'
  },

  {
    question:'tan θ = ข้อใด?',
    choices:[
      'sinθ/cosθ',
      'cosθ/sinθ',
      '1/sinθ',
      '1/cosθ'
    ],
    answer:0,
    explanation:
    'tanθ = sinθ ÷ cosθ'
  },

  {
    question:'สามเหลี่ยมมุมฉากด้านประกอบ 3 และ 4 ด้านตรงข้ามมุมฉากยาวเท่าใด?',
    choices:[
      '4',
      '5',
      '6',
      '7'
    ],
    answer:1,
    explanation:
    'ใช้สูตรพีทาโกรัส √(3²+4²)=√25=5'
  },

  {
    question:'ค่า sin 45° เท่ากับข้อใด?',
    choices:[
      '1/2',
      '√2/2',
      '√3/2',
      '1'
    ],
    answer:1,
    explanation:
    'ค่ามาตรฐานของ sin45° คือ √2/2'
  },

  {
    question:'ค่า cos 45° เท่ากับข้อใด?',
    choices:[
      '1/2',
      '√2/2',
      '√3/2',
      '1'
    ],
    answer:1,
    explanation:
    'ค่ามาตรฐานของ cos45° คือ √2/2'
  },

  {
    question:'ค่า tan 60° เท่ากับข้อใด?',
    choices:[
      '√3',
      '1',
      '√2',
      '1/√3'
    ],
    answer:0,
    explanation:
    'ค่ามาตรฐานของ tan60° คือ √3'
  },

  // ===== ยาก =====

  {
    question:'ถ้า sinθ = 3/5 และ θ เป็นมุมแหลม แล้ว cosθ เท่ากับเท่าใด?',
    choices:[
      '3/5',
      '4/5',
      '5/4',
      '√3'
    ],
    answer:1,
    explanation:
    'ใช้ทฤษฎีพีทาโกรัส จะได้ด้านประชิด = 4 และด้านฉาก = 5 ดังนั้น cosθ = 4/5'
  },

  {
    question:'ถ้า tanθ = 1 และ θ เป็นมุมแหลม แล้ว θ มีค่าเท่าใด?',
    choices:[
      '30°',
      '45°',
      '60°',
      '90°'
    ],
    answer:1,
    explanation:
    'tan45° = 1 ดังนั้น θ = 45°'
  },

  {
    question:'ค่า sin 60° cos 30° เท่ากับข้อใด?',
    choices:[
      '1/2',
      '3/4',
      '√3/2',
      '1'
    ],
    answer:1,
    explanation:
    'sin60° = √3/2 และ cos30° = √3/2 ดังนั้นผลคูณคือ 3/4'
  },

  {
    question:'ถ้า cosθ = 12/13 และ θ เป็นมุมแหลม แล้ว sinθ เท่ากับเท่าใด?',
    choices:[
      '5/13',
      '12/13',
      '13/5',
      '√13'
    ],
    answer:0,
    explanation:
    'ใช้พีทาโกรัส จะได้ด้านตรงข้าม = 5 ดังนั้น sinθ = 5/13'
  },

  {
    question:'ค่า tan 45° + sin 90° เท่ากับเท่าใด?',
    choices:[
      '1',
      '2',
      '3',
      '0'
    ],
    answer:1,
    explanation:
    'tan45° = 1 และ sin90° = 1 ดังนั้น 1+1 = 2'
  }

]