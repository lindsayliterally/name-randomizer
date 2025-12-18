const input = require('readline-sync');

let names = ["Brian", "Frank", "Janice", "Krishna", "Lindsay", "Shelby", "Nandita", "Nathan", "Radha"];

// Shuffle function using Math.random()
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
    }
    return arr;
}

// Initial question
let reshuffle = input.question(`Do you want to reshuffle? (y/n): `);

// Loop until user says no
while (reshuffle.toLowerCase() === 'y') {
    console.log('\nShuffled Names:');
    shuffleArray([...names]).forEach(name => console.log(name)); // Print one name per line

    reshuffle = input.question(`\nDo you want to reshuffle again? (y/n): `);
}

console.log('\nDone! Goodbye.');

