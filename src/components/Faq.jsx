import React from 'react'
import { useState } from 'react'
import { Question } from './Question'
import { questions } from '../data_faq'

export const Faq = () => {
    const [faq] = useState(questions)
    const [index,setIndex] = useState(0)
    
  return (
    <div  className='space-y-4'>
      {faq.map(obj =>  <Question  key={obj.id} {...obj} setIndex={setIndex} index={index} />)}
    </div>
  )
}

