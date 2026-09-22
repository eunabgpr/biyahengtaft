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
  'Ano ang pinaka-importante na Biyaheng essential for you?',
  'If you could only eat one meal for the rest of your life, what would it be?',
  'Are you a morning person or a night owl?',
  'What is your go-to videoke song? Sample!',
  'What is the weirdest food combination you actually enjoy?',
  'What does a perfect day look like to you from start to finish?',
  'What is a book or movie that genuinely changed how you look at the world?',
  'What is a lesson you had to learn the hard way?',
  'Where is the most memorable place you have ever traveled?',
  'What is next on your travel bucket list?',
  'Are you an active vacationer or do you prefer to relax by a pool?',
  'What is the best hidden gem in your current city or hometown?',
  'What is the craziest travel story you have?',
  'What is one life lesson that you think everyone should know?',
  'What’s your biggest fear that you’ve overcome?',
  'What was your favorite subject in school?',
  'What was the best gift you’ve ever received?',
  'What do you think is the best gift you have given?',
  'If you could hang out with any cartoon character, who would you choose and why?',
  'If you had a super power what would it be and why?',
  'If you had to delete all but three apps from your smartphone, which ones would you keep?',
  'What is your favorite subject in school and why?',
  'What’s the best piece of advice you have ever been given?',
  'What would you like to be known/remembered for?',
  'If you could magically become fluent in any language, what would it be?',
  'If you could pick up a new skill in an instant what would it be and why?',
  'If you could be in any movie, what would it be and what character would you play?',
  'What is your favorite TV show and why?',
  'If you could see one movie again for the first time, what would it be and why?',
  'What is your favorite hobby?',
  'What hobby do you want to take up or learn?',
  'If money and time were no object, what would you be doing right now?',
  'Where would you time-travel, if it were possible?',
  'Share a favorite memory from your childhood.',
  'What musical instrument would you want to learn? Why?',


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
