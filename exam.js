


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

const category =
localStorage.getItem('category')
const questions = data[category]
document.getElementById('examTitle')
.innerText = category

let current = 0
let score = 0
let answered = []
let selectedAnswers = []
let isSubmitting = false

const questionText = document.getElementById('questionText')
const answers = document.getElementById('answers')
const questionTag = document.getElementById('questionTag')
const progressFill = document.getElementById('progressFill')
const progressText = document.getElementById('progressText')
const questionGrid = document.getElementById('questionGrid')
const examCard = document.getElementById('examCard')

function renderQuestion(){

  const q = questions[current]

  questionTag.innerText =
  `ข้อ ${current + 1} จาก ${questions.length}`

  questionText.innerText = q.question

  answers.innerHTML = ''

  q.choices.forEach((choice,index)=>{

    const button = document.createElement('button')

    button.className = 'answer-btn'

    button.innerHTML = `
      <div class="radio"></div>
      <div class="answer-text">${choice}</div>
    `
    if(selectedAnswers[current] === index){

  button.classList.add('selected')

  if(index === q.answer){
    button.classList.add('correct')
  }else{
    button.classList.add('wrong')
  }

}
    button.onclick = ()=>{

  if(answered[current]) return

  // ลบ selected ทุกข้อ
  document
    .querySelectorAll('.answer-btn')
    .forEach(btn=>{
      btn.classList.remove('selected')
    })

  // ใส่ selected ข้อที่เลือก
  button.classList.add('selected')
  selectedAnswers[current] = index
  if(index === q.answer){

    button.classList.add('correct')
    score++

  }else{

    button.classList.add('wrong')

  }

  answered[current] = true
  const done =
answered.filter(Boolean).length

if(
  isSubmitting &&
  done === questions.length
){

  setTimeout(()=>{

    showSubmitPopup()

  },300)

}
  updateProgress()
  renderNumbers()

}

    answers.appendChild(button)

  })

  renderNumbers()

}

function renderNumbers(){

  questionGrid.innerHTML = ''

  questions.forEach((_,index)=>{

    const item = document.createElement('div')

    item.className = 'question-number'

    item.innerText = index + 1

    if(index === current){
      item.classList.add('active')
    }

    if(answered[index]){
      item.classList.add('done')
    }

    item.onclick = ()=>{

      current = index
      renderQuestion()

    }

    questionGrid.appendChild(item)

  })

}

function updateProgress(){

  const done =
  answered.filter(Boolean).length

  const percent =
  (done / questions.length) * 100

  progressFill.style.width =
  `${percent}%`

  progressText.innerText =
  `${Math.round(percent)}%`

}

function nextQuestion(){

  // ถ้ายังไม่ใช่ข้อสุดท้าย
  if(current < questions.length - 1){

    current++
    renderQuestion()

  }else{

  const done =
  answered.filter(Boolean).length

  // ยังทำไม่ครบ
  if(done < questions.length){
    isSubmitting = true
    showPopup(
      'ยังทำข้อสอบไม่ครบ',
      `คุณทำแล้ว ${done}/${questions.length} ข้อ`
    )

    // ไปข้อที่ยังไม่ตอบ
    const firstUnanswered =
    answered.findIndex(a => !a)

    current = firstUnanswered

    renderQuestion()

    return

  }

  // ส่งข้อสอบ
  showSubmitPopup()

  if(confirmSubmit){

    examCard.innerHTML = `
      <div class="finish-screen">
        <h1>🎉</h1>
        <p>คะแนน ${score}/${questions.length}</p>
      </div>
    `

  }

}

}

function prevQuestion(){

  if(current > 0){

    current--
    renderQuestion()

  }

}

/* TIMER */

let totalTime = 30 * 60

function startTimer(){

  const timer =
  document.getElementById('timer')

  setInterval(()=>{

    const minutes =
    Math.floor(totalTime / 60)

    const seconds =
    totalTime % 60

    timer.innerText =
    `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`

    if(totalTime > 0){
      totalTime--
    }

  },1000)

}
function showSubmitPopup(){

  document
  .getElementById('submitPopup')
  .classList.add('show')

}

function closeSubmitPopup(){

  document
  .getElementById('submitPopup')
  .classList.remove('show')

}

function submitExam(){

  localStorage.setItem(
    'score',
    score
  )

  localStorage.setItem(
    'total',
    questions.length
  )

  localStorage.setItem(
    'answers',
    JSON.stringify(selectedAnswers)
  )

  localStorage.setItem(
    'category',
    category
  )

  window.location.href =
  'score.html'

}

window.submitExam = submitExam
window.closeSubmitPopup =
closeSubmitPopup
function showPopup(title,message){

  document
  .getElementById('popupTitle')
  .innerText = title

  document
  .getElementById('popupMessage')
  .innerText = message

  document
  .getElementById('popupOverlay')
  .classList.add('show')

}

function closePopup(){

  document
  .getElementById('popupOverlay')
  .classList.remove('show')

}

window.closePopup = closePopup
function goBack(){
  window.location.href = 'math.html'
}
window.goBack = goBack
window.nextQuestion = nextQuestion
window.prevQuestion = prevQuestion
renderQuestion()
updateProgress()
startTimer()