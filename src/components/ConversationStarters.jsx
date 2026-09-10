import conversationStarter from '../assets/conversationstarter.png'
import handleUp from '../assets/handleup.png'
import handleDown from '../assets/handledown.png'
import { useState } from 'react'

const questions = [
  'What is one thing you are grateful for today?',
  'What song always puts you in a good mood?',
  'What is your favorite memory from school?',
  'If you could visit any place in the Philippines, where would you go?',
  'What is one small win you had this week?',
  'Who is someone who has encouraged you recently?',
  'Ano ang pinaka-importante na Biyaheng essential for you?'
]

export default function ConversationStarters() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [isShuffling, setIsShuffling] = useState(false)

  function shuffleQuestion() {
    if (isShuffling) return

    setIsShuffling(true)
    let steps = 0
    const shuffleTimer = window.setInterval(() => {
      steps += 1
      setQuestionIndex((currentIndex) => (currentIndex + 1) % questions.length)

      if (steps === 8) {
        window.clearInterval(shuffleTimer)
        setIsShuffling(false)
      }
    }, 75)
  }

  return (
    <section className="conversation" id="theme">
      <div className="section-inner conversation-inner">
        <div className="conversation-heading">
          <span className="conversation-ray conversation-ray-left-top" />
          <span className="conversation-ray conversation-ray-right-top" />
          <span className="conversation-ray conversation-ray-left-middle" />
          <span className="conversation-ray conversation-ray-right-middle" />
          <span className="conversation-ray conversation-ray-left-bottom" />
          <span className="conversation-ray conversation-ray-right-bottom" />
          <h2>Meet other ka-Biyahe with these conversation starters!</h2>
        </div>

        <div
          className={`conversation-starter${isShuffling ? ' is-shuffling' : ''}`}
          id="testimonies"
          style={{ backgroundImage: `url(${conversationStarter})` }}
        >
          <p className="conversation-question" aria-live="polite">
            {questions[questionIndex]}
          </p>
          <button
            className={`shuffle-handle${isShuffling ? ' is-pulled' : ''}`}
            type="button"
            onClick={shuffleQuestion}
            disabled={isShuffling}
            aria-label="Shuffle to another conversation question"
          >
            <img
              src={isShuffling ? handleDown : handleUp}
              alt=""
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  )
}
