// Constants
const MAX_SIZE = 100;
const MIN_SIZE = 1;
const START_SIZE = 16;

// Elements
const resizeBtn = document.getElementById('resize-btn');
const container = document.getElementById('container');

// Startups
generateGrid(START_SIZE);

// Event Listeners
resizeBtn.addEventListener('click', () => {
    generateGrid(prompt('New size?'));
})

// Functions
function generateGrid(size) {
    if (size < MIN_SIZE) {
        size = MIN_SIZE;
        console.log(size);
    } else if (size > MAX_SIZE) {
        size = MAX_SIZE;
        console.log(size);
    }
    
    if (container.children) {
        container.replaceChildren()
    }
    
    for (let r=1; r<=size; r++) {
        let row = document.createElement('div');
        row.className = 'rows';
        for (let p=1; p<=size; p++) {
            let pixel = document.createElement('div');
            pixel.className = 'plain';
            pixel.addEventListener('mouseover', () => {
                pixel.className = 'colored';
            })
            row.appendChild(pixel);
        }
        container.appendChild(row);
    }
}