import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');

  function handleClear() {
    setDisplay('0');
  }

  function handleButtonClick(value) {
    if (display === '0' && /[0-9]/.test(value)) {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  }

  function handleEquals() {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch (err) {
      setDisplay('Error');
    }
  }

  return (
    <div id="calculator">
      <input id="display" type="text" readOnly value={display} />
      <div>
        <button id="btn-7" onClick={() => handleButtonClick('7')}>7</button>
        <button id="btn-8" onClick={() => handleButtonClick('8')}>8</button>
        <button id="btn-9" onClick={() => handleButtonClick('9')}>9</button>
        <button id="btn-divide" onClick={() => handleButtonClick('/')}>/</button>
      </div>
      <div>
        <button id="btn-4" onClick={() => handleButtonClick('4')}>4</button>
        <button id="btn-5" onClick={() => handleButtonClick('5')}>5</button>
        <button id="btn-6" onClick={() => handleButtonClick('6')}>6</button>
        <button id="btn-multiply" onClick={() => handleButtonClick('*')}>*</button>
      </div>
      <div>
        <button id="btn-1" onClick={() => handleButtonClick('1')}>1</button>
        <button id="btn-2" onClick={() => handleButtonClick('2')}>2</button>
        <button id="btn-3" onClick={() => handleButtonClick('3')}>3</button>
        <button id="btn-subtract" onClick={() => handleButtonClick('-')}>-</button>
      </div>
      <div>
        <button id="btn-0" onClick={() => handleButtonClick('0')}>0</button>
        <button id="btn-E" onClick={() => handleButtonClick('E')}>E</button>
        <button id="btn-equals" onClick={handleEquals}>=</button>
        <button id="btn-add" onClick={() => handleButtonClick('+')}>+</button>
      </div>
      <div>
        <button id="btn-clear" onClick={handleClear}>C</button>
      </div>
    </div>
  );
}
