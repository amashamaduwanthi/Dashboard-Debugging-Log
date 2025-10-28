//Buggy code
/*import React from 'react';
function GreetingWidget() {
    const currentHour = new Date().getHours; // Get the current hour (0-23)
    let greeting;
    if (currentHour < 12) {
        greeting = "Good morning!";
    } else if (currentHour > 12 && currentHour < 18) { // Hint: Check condition
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
        // Bug might be here? Or in the condition? Or how getHours is called?
    }
    return (
        <div style={{ padding: '10px', border: '1 px solid #ccc', borderRadius: '5px' }}>
            {greeting}
        </div>
    );
}
export default GreetingWidget;

 */


//debug code
function GreetingWidget() {
    const currentHour = new Date().getHours();
    let greeting;

    if (currentHour < 12) {
        greeting = "Good morning!";
    } else if (currentHour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    return (
        <div style={{
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px'
        }}>
            {greeting}
        </div>
    );
}

export default GreetingWidget;