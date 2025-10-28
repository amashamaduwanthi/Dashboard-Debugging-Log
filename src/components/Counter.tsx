// buggy code
/*import { useState } from 'react';
function Counter() {
    const [count, setCount] = useState(0);
    const handleIncrement = () => {
        // Intended: increase by 3 on every click
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    };
    return (
        <div style={{ padding: '10px', border: '1 px solid #ccc', borderRadius: '5px', marginTop: '10px' }}>
            <p>Count: {count}</p>
            <button onClick={handleIncrement}>Increment by 3</button>
        </div>
    );
}
export default Counter;

 */

//debugged code
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(prevCount => prevCount + 3);
    };

    return (
        <div style={{
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            marginTop: '10px'
        }}>
            <p>Count: {count}</p>
            <button onClick={handleIncrement}>Increment by 3</button>
        </div>
    );
}

export default Counter;
