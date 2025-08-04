import React, { useEffect, useState } from 'react'

const CustomProgram = () => {
  const array = [
    { name: 'half', calc: (number) => number / 2 },
    { name: 'double', calc: (number) => number * 2 },
    { name: 'increment', calc: (number) => Number(number) + 1 },
    { name: 'decrement', calc: (number) => number - 1 },
  ]

  useEffect(() => {
    setSonuc('')
    setInput('')
  }, [])

  const [input, setInput] = useState('')
  const [sonuc, setSonuc] = useState('')
  const [list, setList] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    let sonucx = 0
    list.map((item) => {
      let enter = array.find((i) => i.name == item)
      if (!sonucx) {
        sonucx = enter.calc(input)
        console.log(enter.calc(input))
      } else {
        sonucx = enter.calc(sonucx)
      }
    })
    setSonuc(sonucx)
    setList([])
  }

  console.log(list)

  return (
    <form className="m-auto w-1/2 p-10 justify-center align-middle">
      <div className="flex justify-center max-w-3xl">
        <div className="flex-1 justify-start">
          {array.map((item) => {
            return (
              <button
                type="button"
                className="bg-slate-200 font-sans text-black border-black border-2 p-2"
                onClick={() => {
                  console.log(item.name)
                  setList((p) => [...p, item.name])
                }}
                key={item.name}
              >
                {item.name}
              </button>
            )
          })}
        </div>
        <div className="flex-1 justify-end">
          <button
            type="button"
            className="bg-slate-200 font-sans text-black border-black border-2 p-2"
            onClick={() => {
              setList([])
              setSonuc('')
              setInput('')
            }}
          >
            Temizle
          </button>
        </div>
      </div>
      <h2 className="m-auto font-bold text-lg mt-5">Fonksiyonum</h2>
      <div>
        {list.map((item, index) => {
          return <p key={index}>{item}</p>
        })}
      </div>
      <div className="inline-block max-w-lg">
        <input
          min="0"
          type="number"
          className="w-xl bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
          placeholder="Type here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="bg-slate-200 font-sans text-black border-black border-2 p-2"
          onClick={handleSubmit}
        >
          Gönder
        </button>
      </div>
      <div>
        <p className="font-bold">Son Yürütme:</p>
        <p className="font-mono">
          {input} {`->Fonksiyon->`} {sonuc}{' '}
        </p>
      </div>
    </form>
  )
}
export default CustomProgram
