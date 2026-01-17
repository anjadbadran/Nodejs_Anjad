async function run() {
    try {
        // course-related test removed per user request

        const personRes = await fetch('http://localhost:3000/persons', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ full_name: 'Node Tester', gender: 'M', type: 'civil' }),
        });
        const personText = await personRes.text();
        console.log('POST /persons status', personRes.status);
        console.log('Body:', personText);
    } catch (err) {
        console.error(err);
    }
}

run();