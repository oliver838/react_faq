import { useState } from 'react'
import { Faq } from './components/Faq';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <div className='min-h-screen bg-gradient-to-br    from-indigo-50 to-purple-200 flex justify-center items-center'>
        <div className='max-w-2xl bg-white shadow-xl rounded-4xl p-10'>
          <h1 className=' text-indigo-600 font-bold text-center text-2xl mb-10'>Questions and Answers about Login</h1>
          <Faq/>
        </div>
       </div>
    </>
  )
}

export default App
