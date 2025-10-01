// ดึง element จาก HTML
const cardContainer = document.getElementById('cardContainer');
const addCardBtn = document.getElementById('addCardBtn');
const fetchCardBtn = document.getElementById('fetchCardBtn');

// Higher-order function: สร้าง card
function createCard(title, content) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h4>${title}</h4><p>${content}</p>`;
    return card;
}

// Higher-order function: เพิ่ม card เข้า container
function addCardToContainer(createCardFunc, title, content) {
    const card = createCardFunc(title, content);
    if(cardContainer) { // ตรวจสอบ container
        cardContainer.appendChild(card);
    } else {
        console.error('cardContainer is null!');
    }
}

// Event: เพิ่ม card แบบ manual
addCardBtn.addEventListener('click', () => {
    const title = `Card ${cardContainer.children.length + 1}`;
    const content = 'This is a manually added card';
    addCardToContainer(createCard, title, content);
});

// Event: เพิ่ม card จาก Fetch API
fetchCardBtn.addEventListener('click', async () => {
    try {
        // ดึงข้อมูลจาก JSON Placeholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/https://www.youtube.com/');
        if(!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        // ใช้ Higher-order function เพิ่ม card
        addCardToContainer(createCard, data.title, data.body);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
});
