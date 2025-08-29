import React, { useState } from 'react'

const buttons = [
  ['GT','7','8','9','÷'],
  ['CE','4','5','6','×'],
  ['AC','1','2','3','-'],
  ['00','0','.','=','+'],
  ['%', '√', 'MRC', 'M-', 'M+'] // extra row (styled smaller)
]

function formatDisplay(value) {
  return value;
}

export default function App(){
  const [display, setDisplay] = useState('')
  const [memory, setMemory] = useState(null)

  const onButton = (btn) => {
    if (btn === 'AC') { setDisplay(''); return; }
    if (btn === 'CE') { setDisplay(prev => prev.slice(0,-1)); return; }
    if (btn === '=') {
      try {
        // replace × ÷ with * /
        const expr = display.replace(/×/g,'*').replace(/÷/g,'/')
        // support √ as sqrt(x) of the last number
        const safeExpr = expr.replace(/√/g, 'Math.sqrt')
        // eslint-disable-next-line no-eval
        const res = eval(safeExpr)
        setDisplay(String(res))
      } catch(e){
        setDisplay('Error')
      }
      return;
    }
    if (btn === 'M+') { setMemory(m => Number(display||0) + (m||0)); return; }
    if (btn === 'M-') { setMemory(m => (m||0) - Number(display||0)); return; }
    if (btn === 'MRC') { setDisplay(String(memory || '0')); setMemory(null); return; }
    // simple operations and digits
    setDisplay(prev => prev + btn)
  }

  return (
    <div className="page">
      <div className="calculator">
        <div className="screen">{formatDisplay(display || '0')}</div>
        <div className="keys">
          {buttons.flat().map((b, i) => (
            <button key={i} className={`key key-${b.replace(/[^a-zA-Z0-9]/g,'')}`} onClick={()=>onButton(b)}>
              {b}
            </button>
          ))}
        </div>
      </div>
      <footer className="credit">Created by Suryabhan Singh</footer>
    </div>
  )
}
