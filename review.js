import { setQuestions } from './questions/set.js'
import { inequalityQuestions } from './questions/inequality.js'
import { coordinateQuestions } from './questions/coordinate.js'
import { functionQuestions } from './questions/function.js'
import { lineQuestions } from './questions/line.js'
import { conicQuestions } from './questions/conic.js'
import { sequenceQuestions } from './questions/sequence.js'
import { trigQuestions } from './questions/trig.js'
import { vectorQuestions } from './questions/vector.js'
import { complexQuestions } from './questions/complex.js'
import { probabilityQuestions } from './questions/probability.js'

/* =========================
   QUESTION DATA
========================= */

const data = {

  "เซต": setQuestions,
  "อสมการ": inequalityQuestions,
  "พิกัด": coordinateQuestions,
  "ฟังก์ชัน": functionQuestions,
  "เส้นตรง": lineQuestions,
  "ภาพตัดกรวย": conicQuestions,
  "ลำดับ": sequenceQuestions,
  "ตรีโกณ": trigQuestions,
  "เวกเตอร์": vectorQuestions,
  "จำนวนเชิงซ้อน": complexQuestions,
  "ความน่าจะเป็น": probabilityQuestions

}

/* =========================
   LOAD DATA
========================= */

const category =
localStorage.getItem('category')

const questions =
data[category]

const selectedAnswers =
JSON.parse(localStorage.getItem('answers')) || []

const container =
document.getElementById('reviewContainer')

/* =========================
   SCORE VARIABLES
========================= */

let correctCount = 0
let wrongCount = 0
let unansweredCount = 0

/* =========================
   CREATE REVIEW CARDS
========================= */

questions.forEach((q,index)=>{

  const userAnswer =
  selectedAnswers[index]

  const isCorrect =
  userAnswer === q.answer

  const isUnanswered =
  userAnswer === undefined

  /* =========================
     COUNT SCORE
  ========================= */

  if(isUnanswered){

    unansweredCount++

  }
  else if(isCorrect){

    correctCount++

  }
  else{

    wrongCount++

  }

  /* =========================
     CREATE CARD
  ========================= */

  const card =
  document.createElement('div')

  card.className = `
  review-card
  ${
    isCorrect
    ? 'correct-card'
    : isUnanswered
    ? 'unanswered-card'
    : 'wrong-card'
  }
  `

  card.innerHTML = `

    <div class="review-top">

      <div class="question-left">

        <div class="question-number">
          ${index + 1}
        </div>

        <div class="question-text">
          ${q.question}
        </div>

      </div>

      <div class="${
        isCorrect
        ? 'status correct'
        : isUnanswered
        ? 'status unanswered'
        : 'status wrong'
      }">

        ${
          isCorrect
          ? '✓ ถูกต้อง'
          : isUnanswered
          ? '○ ไม่ตอบ'
          : '✕ ผิด'
        }

      </div>

    </div>

    <div class="answer-grid">

      <!-- USER ANSWER -->

      <div class="
        answer-box
        ${
          isCorrect
          ? 'correct-box'
          : isUnanswered
          ? ''
          : 'wrong-box'
        }
      ">

        <span class="label">
          คำตอบของคุณ
        </span>

        <div class="answer-value">

          ${
            isUnanswered
            ? 'ไม่ได้ตอบ'
            : q.choices[userAnswer]
          }

        </div>

      </div>

      <!-- CORRECT ANSWER -->

      <div class="answer-box correct-box">

        <span class="label">
          เฉลย
        </span>

        <div class="answer-value">
          ${q.choices[q.answer]}
        </div>

      </div>

    </div>

    <!-- EXPLANATION -->

    <div class="explanation">

      <div class="ex-title">
        คำอธิบาย
      </div>

      <p>
        ${q.explanation || '-'}
      </p>

    </div>

  `

  container.appendChild(card)

})

/* =========================
   CALCULATE PERCENT
========================= */

const percent =
Math.round(
  (correctCount / questions.length) * 100
)

/* =========================
   UPDATE SCORE CARD
========================= */

document.querySelector('.score').innerHTML =
`${correctCount} <span>/ ${questions.length}</span>`

document.querySelector('.percent').innerHTML =
`คะแนนเฉลี่ย ${percent}%`

/* =========================
   UPDATE STATS
========================= */

const statNumbers =
document.querySelectorAll('.stat-item strong')

if(statNumbers.length >= 3){

  statNumbers[0].textContent =
  `${correctCount} ข้อ`

  statNumbers[1].textContent =
  `${wrongCount} ข้อ`

  statNumbers[2].textContent =
  `${unansweredCount} ข้อ`

}

/* =========================
   UPDATE FILTER COUNT
========================= */

document.getElementById('allCount').textContent =
questions.length

document.getElementById('correctCount').textContent =
correctCount

document.getElementById('wrongCount').textContent =
wrongCount

document.getElementById('unansweredCount').textContent =
unansweredCount

/* =========================
   BACK BUTTON
========================= */
/* =========================
   FILTER SYSTEM
========================= */

const filterButtons =
document.querySelectorAll('.filter-btn')

filterButtons.forEach(button=>{

  button.addEventListener('click',()=>{

    /* REMOVE ACTIVE */

    filterButtons.forEach(btn=>{

      btn.classList.remove('active')

    })

    /* ADD ACTIVE */

    button.classList.add('active')

    const filter =
    button.dataset.filter

    const cards =
    document.querySelectorAll('.review-card')

    cards.forEach(card=>{

      card.style.display = 'block'

      if(filter === 'correct'){

        if(!card.classList.contains('correct-card')){

          card.style.display = 'none'

        }

      }

      else if(filter === 'wrong'){

        if(!card.classList.contains('wrong-card')){

          card.style.display = 'none'

        }

      }

      else if(filter === 'unanswered'){

        if(!card.classList.contains('unanswered-card')){

          card.style.display = 'none'

        }

      }

    })

  })

})
function goBack(){

  history.back()

}

window.goBack = goBack