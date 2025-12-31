// content
document.body.innerHTML = '';
document.body.style.cssText = 'margin: 0; padding: 0; font-family: "Segoe UI", Arial, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; display: flex; flex-direction: column;';

// Add Google Fonts
const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';
fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
document.head.appendChild(fontLink);


// NAVIGATION 
// ============================================
const nav = document.createElement('nav');
nav.style.cssText = 'background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); padding: 15px 0; position: fixed; width: 100%; top: 0; z-index: 1000; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border-bottom: 1px solid rgba(0,0,0,0.05);';

const navContainer = document.createElement('div');
navContainer.style.cssText = 'max-width: 1400px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 0 30px; position: relative;';

// Logo
const logo = document.createElement('div');
logo.textContent = 'JS DOM Project';
logo.style.cssText = 'background: linear-gradient(90deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 28px; font-weight: 700; cursor: pointer; letter-spacing: -0.5px; font-family: "Poppins", sans-serif;';

logo.onclick = function() {
    showPage('home');
};

const navLinks = document.createElement('ul');
navLinks.id = 'navLinks';
navLinks.style.cssText = 'display: flex; list-style: none; margin: 0; padding: 0; gap: 30px;';

const pages = [
    { name: 'Home', page: 'home' },
    { name: 'Service', page: 'service' },
    { name: 'Contact', page: 'contact' },
    { name: 'About', page: 'about' }
];

pages.forEach(page => {
    const li = document.createElement('li');
    
    const a = document.createElement('a');
    a.textContent = page.name;
    a.style.cssText = 'color: #333; text-decoration: none; font-size: 16px; padding: 10px 20px; border-radius: 8px; transition: all 0.3s; cursor: pointer; font-weight: 500;';
    
    a.onmouseover = function() {
        this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        this.style.color = 'white';
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 6px 15px rgba(102, 126, 234, 0.3)';
    };
    
    a.onmouseout = function() {
        this.style.background = 'transparent';
        this.style.color = '#333';
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    };
    
    a.onclick = function() {
        showPage(page.page);
    };
    
    li.appendChild(a);
    navLinks.appendChild(li);
});

// Add all elements to nav
navContainer.appendChild(logo);
navContainer.appendChild(navLinks);
nav.appendChild(navContainer);
document.body.appendChild(nav);


// MESSAGE DISPLAY 
// ============================================
const messageDisplay = document.createElement('div');
messageDisplay.id = 'messageDisplay';
messageDisplay.style.cssText = 'position: fixed; bottom: 20px; right: 20px; width: 400px; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); color: #333; padding: 15px; border-radius: 16px; font-family: "Poppins", sans-serif; font-size: 14px; z-index: 999; max-height: 300px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.3); box-shadow: 0 8px 32px rgba(0,0,0,0.1); display: none;';

const messageTitle = document.createElement('div');
messageTitle.textContent = ' Output Messages';
messageTitle.style.cssText = 'color: #667eea; font-weight: 600; margin-bottom: 10px; border-bottom: 2px solid rgba(102, 126, 234, 0.2); padding-bottom: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 16px;';

const clearMessageBtn = document.createElement('button');
clearMessageBtn.textContent = 'Clear';
clearMessageBtn.style.cssText = 'background: linear-gradient(135deg, #ff6b6b, #ee5a52); color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 500; transition: all 0.3s;';

clearMessageBtn.onmouseover = function() {
    this.style.transform = 'translateY(-2px)';
    this.style.boxShadow = '0 4px 15px rgba(238, 90, 82, 0.4)';
};

clearMessageBtn.onmouseout = function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = 'none';
};

clearMessageBtn.onclick = function() {
    messageContent.innerHTML = '';
    messageDisplay.style.display = 'none';
};

messageTitle.appendChild(clearMessageBtn);

const messageContent = document.createElement('div');
messageContent.id = 'messageContent';
messageContent.style.cssText = 'line-height: 1.5; max-height: 220px; overflow-y: auto;';

messageDisplay.appendChild(messageTitle);
messageDisplay.appendChild(messageContent);
document.body.appendChild(messageDisplay);

// Function to add messages to display
function addMessage(message) {
    messageDisplay.style.display = 'block';
    const newMessage = document.createElement('div');
    newMessage.textContent = '→ ' + message;
    newMessage.style.cssText = 'margin-bottom: 8px; padding: 10px; background: rgba(102, 126, 234, 0.08); border-radius: 8px; border-left: 3px solid #667eea; font-size: 14px;';
    
    messageContent.appendChild(newMessage);
    messageContent.scrollTop = messageContent.scrollHeight;
}


// MAIN CONTENT AREA
// ============================================
const main = document.createElement('main');
main.style.cssText = 'margin-top: 90px; padding: 30px; max-width: 1400px; margin-left: auto; margin-right: auto; flex: 1; min-height: calc(100vh - 120px);';
document.body.appendChild(main);


// PAGE FUNCTIONS
// ============================================
function showPage(pageName) {
    main.style.opacity = '0.7';
    main.style.transition = 'opacity 0.3s';
    
    setTimeout(() => {
        main.innerHTML = '';
        main.style.opacity = '1';
        
        if (pageName === 'home') showHome();
        else if (pageName === 'service') showService();
        else if (pageName === 'assignments') showAssignments();
        else if (pageName === 'contact') showContact();
        else if (pageName === 'about') showAbout();
    }, 200);
}

// ============================================
// SERVICE PAGE (27 JAVASCRIPT EXAMPLES)
// ============================================
function showService() {
    const page = document.createElement('div');
    page.style.cssText = 'background: white; border-radius: 20px; padding: 40px; margin-bottom: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.08);';
    
    const header = document.createElement('div');
    header.style.cssText = 'text-align: center; margin-bottom: 40px;';
    
    const h1 = document.createElement('h1');
    h1.innerHTML = 'JavaScript Examples';
    h1.style.cssText = 'font-size: 42px; margin-bottom: 15px; font-weight: 700; background: linear-gradient(90deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent;';
    
    const subtitle = document.createElement('p');
    subtitle.textContent = '27 interactive JavaScript examples covering Objects, DOM, and Events';
    subtitle.style.cssText = 'color: #64748b; font-size: 18px;';
    
    header.appendChild(h1);
    header.appendChild(subtitle);
    
    // Create chapters section
    const chaptersContainer = document.createElement('div');
    chaptersContainer.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 30px; margin-top: 30px;';
    
    // Chapter 7: Objects
    const chapter7Card = document.createElement('div');
    chapter7Card.style.cssText = 'background: white; border-radius: 20px; padding: 30px; border: 2px solid #667eea20; box-shadow: 0 5px 20px rgba(0,0,0,0.05);';
    
    const chapter7Title = document.createElement('h3');
    chapter7Title.innerHTML = 'Chapter 7: Objects';
    chapter7Title.style.cssText = 'color: #667eea; font-size: 24px; margin-bottom: 20px; font-weight: 700;';
    
    const chapter7Examples = document.createElement('div');
    chapter7Examples.style.cssText = 'display: flex; flex-direction: column; gap: 15px;';
    
    const objectsExamples = [
        '1. Basic Object Creation',
        '2. Object with Methods',
        '3. Constructor Function',
        '4. Accessing Object Properties',
        '5. Modifying Object Properties',
        '6. for...in Loop',
        '7. Object.keys and Object.values',
        '8. JSON Stringify',
        '9. JSON Parse'
    ];
    
    objectsExamples.forEach(example => {
        const exampleItem = document.createElement('div');
        exampleItem.style.cssText = 'padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #667eea;';
        exampleItem.textContent = example;
        chapter7Examples.appendChild(exampleItem);
    });
    
    chapter7Card.appendChild(chapter7Title);
    chapter7Card.appendChild(chapter7Examples);
    
    // Chapter 8: DOM
    const chapter8Card = document.createElement('div');
    chapter8Card.style.cssText = 'background: white; border-radius: 20px; padding: 30px; border: 2px solid #764ba220; box-shadow: 0 5px 20px rgba(0,0,0,0.05);';
    
    const chapter8Title = document.createElement('h3');
    chapter8Title.innerHTML = 'Chapter 8: DOM';
    chapter8Title.style.cssText = 'color: #764ba2; font-size: 24px; margin-bottom: 20px; font-weight: 700;';
    
    const chapter8Examples = document.createElement('div');
    chapter8Examples.style.cssText = 'display: flex; flex-direction: column; gap: 15px;';
    
    const domExamples = [
        '10. getElementById',
        '11. querySelector',
        '12. querySelectorAll',
        '13. createElement',
        '14. innerHTML vs textContent',
        '15. classList Methods',
        '16. Style Manipulation',
        '17. Attribute Manipulation',
        '18. Remove Element'
    ];
    
    domExamples.forEach(example => {
        const exampleItem = document.createElement('div');
        exampleItem.style.cssText = 'padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #764ba2;';
        exampleItem.textContent = example;
        chapter8Examples.appendChild(exampleItem);
    });
    
    chapter8Card.appendChild(chapter8Title);
    chapter8Card.appendChild(chapter8Examples);
    
    // Chapter 9: Events
    const chapter9Card = document.createElement('div');
    chapter9Card.style.cssText = 'background: white; border-radius: 20px; padding: 30px; border: 2px solid #667eea20; box-shadow: 0 5px 20px rgba(0,0,0,0.05);';
    
    const chapter9Title = document.createElement('h3');
    chapter9Title.innerHTML = 'Chapter 9: Events';
    chapter9Title.style.cssText = 'color: #667eea; font-size: 24px; margin-bottom: 20px; font-weight: 700;';
    
    const chapter9Examples = document.createElement('div');
    chapter9Examples.style.cssText = 'display: flex; flex-direction: column; gap: 15px;';
    
    const eventsExamples = [
        '19. Click Event',
        '20. Mouse Events',
        '21. Keyboard Events',
        '22. Input Event',
        '23. Focus/Blur Events',
        '24. Form Submit Event',
        '25. Event Delegation',
        '26. Prevent Default',
        '27. Event Bubbling'
    ];
    
    eventsExamples.forEach(example => {
        const exampleItem = document.createElement('div');
        exampleItem.style.cssText = 'padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #667eea;';
        exampleItem.textContent = example;
        chapter9Examples.appendChild(exampleItem);
    });
    
    chapter9Card.appendChild(chapter9Title);
    chapter9Card.appendChild(chapter9Examples);
    
    chaptersContainer.appendChild(chapter7Card);
    chaptersContainer.appendChild(chapter8Card);
    chaptersContainer.appendChild(chapter9Card);
    
    // View All Examples Button
    const viewExamplesBtn = document.createElement('button');
    viewExamplesBtn.textContent = 'View All 27 Examples';
    viewExamplesBtn.style.cssText = `
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        padding: 18px 40px;
        border-radius: 12px;
        cursor: pointer;
        font-size: 18px;
        font-weight: 600;
        margin: 40px auto 0;
        display: block;
        transition: all 0.3s;
    `;
    
    viewExamplesBtn.onmouseover = function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
    };
    
    viewExamplesBtn.onmouseout = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    };
    
    viewExamplesBtn.onclick = function() {
        showPage('assignments');
    };
    
    page.appendChild(header);
    page.appendChild(chaptersContainer);
    page.appendChild(viewExamplesBtn);
    
    main.appendChild(page);
}

// HOME PAGE
// ============================================
function showHome() {
    const page = document.createElement('div');
    page.style.cssText = 'position: relative; min-height: calc(100vh - 120px); width: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden; background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); border-radius: 20px; padding: 40px;';
    
    const bgContainer = document.createElement('div');
    bgContainer.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; overflow: hidden; border-radius: 20px;';
    
    for (let i = 0; i < 15; i++) {
        const circle = document.createElement('div');
        const size = Math.random() * 400 + 100;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const opacity = Math.random() * 0.1 + 0.05;
        
        circle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, rgba(102, 126, 234, ${opacity}), rgba(118, 75, 162, ${opacity * 0.5}));
            left: ${x}%;
            top: ${y}%;
            filter: blur(40px);
        `;
        bgContainer.appendChild(circle);
    }
    
    const contentContainer = document.createElement('div');
    contentContainer.style.cssText = 'text-align: center; padding: 60px; background: rgba(255, 255, 255, 0.05); border-radius: 30px; backdrop-filter: blur(20px); max-width: 900px; margin: 20px; position: relative; z-index: 2; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 25px 50px rgba(0,0,0,0.3);';
    
    const h1 = document.createElement('h1');
    h1.innerHTML = 'JavaScript <span style="background: linear-gradient(90deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">DOM Mastery</span>';
    h1.style.cssText = 'color: white; font-size: 64px; margin-bottom: 25px; font-weight: 700; letter-spacing: -1px; line-height: 1.2; font-family: "Poppins", sans-serif;';
    
    const subtitle = document.createElement('p');
    subtitle.innerHTML = 'Interactive Portfolio Website<br><span style="color: #94a3b8; font-size: 24px; font-weight: 400; display: block; margin-top: 15px;">100% Pure JavaScript - No HTML/CSS Files</span>';
    subtitle.style.cssText = 'color: #cbd5e1; font-size: 22px; margin-bottom: 60px; line-height: 1.8;';
    
    const statsContainer = document.createElement('div');
    statsContainer.style.cssText = 'display: flex; gap: 30px; justify-content: center; margin-bottom: 50px; flex-wrap: wrap;';
    
    const stats = [
        { number: '27', label: 'Examples' },
        { number: '3', label: 'Chapters' },
        { number: '100%', label: 'JavaScript' },
        { number: '4', label: 'Pages' }
    ];
    
    stats.forEach(stat => {
        const statCard = document.createElement('div');
        statCard.style.cssText = 'background: rgba(255, 255, 255, 0.08); padding: 25px 30px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); min-width: 120px; cursor: pointer; transition: all 0.3s;';
        
        statCard.onmouseover = function() {
            this.style.transform = 'translateY(-5px)';
            this.style.background = 'rgba(255, 255, 255, 0.15)';
        };
        
        statCard.onmouseout = function() {
            this.style.transform = 'translateY(0)';
            this.style.background = 'rgba(255, 255,255, 0.08)';
        };
        
        const number = document.createElement('div');
        number.textContent = stat.number;
        number.style.cssText = 'font-size: 36px; font-weight: 700; background: linear-gradient(90deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px;';
        
        const label = document.createElement('div');
        label.textContent = stat.label;
        label.style.cssText = 'color: #94a3b8; font-size: 16px;';
        
        statCard.appendChild(number);
        statCard.appendChild(label);
        statsContainer.appendChild(statCard);
    });
    
    const buttonsContainer = document.createElement('div');
    buttonsContainer.style.cssText = 'display: flex; gap: 30px; justify-content: center; margin-top: 30px; flex-wrap: wrap;';
    
    const startBtn1 = document.createElement('button');
    startBtn1.innerHTML = `
        <div style="font-size: 22px; font-weight: 600; margin-bottom: 8px;">JavaScript Examples</div>
        <div style="font-size: 14px; opacity: 0.8;">27 Interactive Examples</div>
    `;
    startBtn1.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 35px 40px; border-radius: 20px; cursor: pointer; transition: all 0.4s; min-width: 300px; box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; font-family: "Poppins", sans-serif;';
    
    startBtn1.onmouseover = function() {
        this.style.transform = 'translateY(-10px) scale(1.05)';
        this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.5)';
    };
    
    startBtn1.onmouseout = function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
    };
    
    startBtn1.onclick = function() {
        showPage('service');
    };
    
    const startBtn2 = document.createElement('button');
    startBtn2.innerHTML = `
        <div style="font-size: 22px; font-weight: 600; margin-bottom: 8px;">Object Examples</div>
        <div style="font-size: 14px; opacity: 0.8;">Advanced JavaScript</div>
    `;
    startBtn2.style.cssText = 'background: linear-gradient(135deg, #0f172a, #1e293b); color: white; border: none; padding: 35px 40px; border-radius: 20px; cursor: pointer; transition: all 0.4s; min-width: 300px; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; font-family: "Poppins", sans-serif; border: 1px solid rgba(255,255,255,0.1);';
    
    startBtn2.onmouseover = function() {
        this.style.transform = 'translateY(-10px) scale(1.05)';
        this.style.boxShadow = '0 20px 40px rgba(15, 23, 42, 0.5)';
        this.style.border = '1px solid rgba(102, 126, 234, 0.3)';
    };
    
    startBtn2.onmouseout = function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.3)';
        this.style.border = '1px solid rgba(255,255,255,0.1)';
    };
    
    startBtn2.onclick = function() {
        showPage('assignments');
        setTimeout(() => {
            runPart2Examples();
        }, 300);
    };
    
    buttonsContainer.appendChild(startBtn1);
    buttonsContainer.appendChild(startBtn2);
    
    contentContainer.appendChild(h1);
    contentContainer.appendChild(subtitle);
    contentContainer.appendChild(statsContainer);
    contentContainer.appendChild(buttonsContainer);
    
    page.appendChild(bgContainer);
    page.appendChild(contentContainer);
    
    main.innerHTML = '';
    main.appendChild(page);
}

// ASSIGNMENTS PAGE
// ============================================
function showAssignments() {
    const page = document.createElement('div');
    page.style.cssText = 'display: flex; gap: 30px;';
    
    const sidebar = document.createElement('div');
    sidebar.style.cssText = 'flex: 0 0 280px; background: white; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); height: fit-content;';
    
    const sidebarTitle = document.createElement('h3');
    sidebarTitle.textContent = ' Chapters';
    sidebarTitle.style.cssText = 'color: #667eea; font-size: 22px; margin-bottom: 25px; font-weight: 600;';
    
    const chapterList = document.createElement('div');
    chapterList.style.cssText = 'display: flex; flex-direction: column; gap: 15px;';
    
    const chapters = [
        { id: 'ch7', name: 'Chapter 7: Objects' },
        { id: 'ch8', name: 'Chapter 8: DOM' },
        { id: 'ch9', name: 'Chapter 9: Events' }
    ];
    
    chapters.forEach(chapter => {
        const chapterBtn = document.createElement('button');
        chapterBtn.textContent = chapter.name;
        chapterBtn.style.cssText = `
            background: white;
            color: #333;
            border: 2px solid #e2e8f0;
            padding: 16px 20px;
            border-radius: 12px;
            cursor: pointer;
            text-align: left;
            font-size: 16px;
            font-weight: 500;
            transition: all 0.3s;
        `;
        
        chapterBtn.onmouseover = function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        };
        
        chapterBtn.onmouseout = function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        };
        
        chapterBtn.onclick = function() {
            document.querySelectorAll('.chapter-content').forEach(content => {
                content.style.display = 'none';
            });
            document.getElementById(chapter.id + 'Content').style.display = 'block';
            
            chapterList.querySelectorAll('button').forEach(btn => {
                btn.style.background = 'white';
                btn.style.borderColor = '#e2e8f0';
                btn.style.color = '#333';
            });
            this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            this.style.borderColor = 'transparent';
            this.style.color = 'white';
        };
        
        chapterList.appendChild(chapterBtn);
    });
    
    sidebar.appendChild(sidebarTitle);
    sidebar.appendChild(chapterList);
    
    const part2Btn = document.createElement('button');
    part2Btn.textContent = 'Run Object Examples';
    part2Btn.style.cssText = `
        background: linear-gradient(135deg, #0f172a, #1e293b);
        color: white;
        border: none;
        padding: 18px 24px;
        border-radius: 12px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        margin-top: 30px;
        width: 100%;
        transition: all 0.3s;
    `;
    
    part2Btn.onmouseover = function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 10px 25px rgba(15, 23, 42, 0.3)';
    };
    
    part2Btn.onmouseout = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    };
    
    part2Btn.onclick = function() {
        runPart2Examples();
    };
    
    sidebar.appendChild(part2Btn);
    
    const contentArea = document.createElement('div');
    contentArea.style.cssText = 'flex: 1;';
    contentArea.id = 'chapterContentArea';
    
    createChapter7Examples(contentArea);
    createChapter8Examples(contentArea);
    createChapter9Examples(contentArea);
    
    page.appendChild(sidebar);
    page.appendChild(contentArea);
    
    main.appendChild(page);
    
    setTimeout(() => {
        chapterList.querySelector('button').click();
    }, 100);
}

// CHAPTER 7 EXAMPLES (9 Examples)
// ============================================
function createChapter7Examples(container) {
    const chapter7 = document.createElement('div');
    chapter7.id = 'ch7Content';
    chapter7.className = 'chapter-content';
    chapter7.style.cssText = 'display: block;';
    
    chapter7.appendChild(createExample(
        '1. Basic Object Creation',
        `const person = {
    name: "Sharmaake",
    age: 22,
    city: "Mogadishu"
};`,
        'Run Example 1',
        function() {
            const person = {
                name: "Sharmaake",
                age: 22,
                city: "Mogadishu"
            };
            addMessage('Person Object Created:');
            addMessage('Name: ' + person.name);
            addMessage('Age: ' + person.age);
            addMessage('City: ' + person.city);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #e8f4fc; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #667eea;';
            displayDiv.innerHTML = `
                <div style="color: #667eea; font-weight: bold; margin-bottom: 5px;">Object Created:</div>
                <div>Name: ${person.name}</div>
                <div>Age: ${person.age}</div>
                <div>City: ${person.city}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '2. Object with Methods',
        `const calculator = {
    add: function(a, b) {
        return a + b;
    },
    multiply: function(a, b) {
        return a * b;
    }
};`,
        'Run Example 2',
        function() {
            const calculator = {
                add: function(a, b) {
                    return a + b;
                },
                multiply: function(a, b) {
                    return a * b;
                }
            };
            const sum = calculator.add(5, 3);
            const product = calculator.multiply(5, 3);
            addMessage('Calculator Results:');
            addMessage('5 + 3 = ' + sum);
            addMessage('5 * 3 = ' + product);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #e8f4fc; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #764ba2;';
            displayDiv.innerHTML = `
                <div style="color: #764ba2; font-weight: bold; margin-bottom: 5px;">Calculator Results:</div>
                <div>5 + 3 = ${sum}</div>
                <div>5 * 3 = ${product}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '3. Constructor Function',
        `function Student(name, id, grade) {
    this.name = name;
    this.id = id;
    this.grade = grade;
    this.getInfo = function() {
        return this.name + " (" + this.id + ")";
    };
}`,
        'Run Example 3',
        function() {
            function Student(name, id, grade) {
                this.name = name;
                this.id = id;
                this.grade = grade;
                this.getInfo = function() {
                    return this.name + " (" + this.id + ")";
                };
            }
            const student1 = new Student("Ali", "S001", "A");
            addMessage('Student Object:');
            addMessage(student1.getInfo());
            addMessage('Grade: ' + student1.grade);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #f0e6ff; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #9b59b6;';
            displayDiv.innerHTML = `
                <div style="color: #9b59b6; font-weight: bold; margin-bottom: 5px;">Student Created:</div>
                <div>Name: ${student1.name}</div>
                <div>ID: ${student1.id}</div>
                <div>Grade: ${student1.grade}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '4. Accessing Object Properties',
        `const book = {
    title: "JavaScript Guide",
    author: "Sharmaake Abdi",
    pages: 350,
    price: 29.99
};`,
        'Run Example 4',
        function() {
            const book = {
                title: "JavaScript Guide",
                author: "Sharmaake Abdi",
                pages: 350,
                price: 29.99
            };
            addMessage('Book Properties:');
            addMessage('Title: ' + book.title);
            addMessage('Author: ' + book.author);
            addMessage('Pages: ' + book.pages);
            addMessage('Price: $' + book.price);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #fff9e6; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #f39c12;';
            displayDiv.innerHTML = `
                <div style="color: #f39c12; font-weight: bold; margin-bottom: 5px;">Book Details:</div>
                <div>Title: ${book.title}</div>
                <div>Author: ${book.author}</div>
                <div>Pages: ${book.pages}</div>
                <div>Price: $${book.price}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '5. Modifying Object Properties',
        `const car = {
    brand: "Toyota",
    model: "Camry",
    year: 2020
};`,
        'Run Example 5',
        function() {
            const car = {
                brand: "Toyota",
                model: "Camry",
                year: 2020
            };
            addMessage('Original Car: ' + car.brand + ' ' + car.model);
            
            car.year = 2023;
            car.color = "Blue";
            
            addMessage('Modified Car:');
            addMessage('Year: ' + car.year);
            addMessage('Color: ' + car.color);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #e6ffe6; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #27ae60;';
            displayDiv.innerHTML = `
                <div style="color: #27ae60; font-weight: bold; margin-bottom: 5px;">Car Modified:</div>
                <div>${car.brand} ${car.model}</div>
                <div>Year: ${car.year} (updated)</div>
                <div>Color: ${car.color} (added)</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '6. for...in Loop',
        `const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    yellow: "#ffff00"
};`,
        'Run Example 6',
        function() {
            const colors = {
                red: "#ff0000",
                green: "#00ff00",
                blue: "#0000ff",
                yellow: "#ffff00"
            };
            addMessage('Color Object Properties:');
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #ffe6f2; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #e74c3c;';
            displayDiv.innerHTML = '<div style="color: #e74c3c; font-weight: bold; margin-bottom: 5px;">Color Properties:</div>';
            
            for (let key in colors) {
                addMessage(key + ': ' + colors[key]);
                const colorDiv = document.createElement('div');
                colorDiv.style.cssText = 'display: flex; align-items: center; gap: 10px; margin: 5px 0;';
                colorDiv.innerHTML = `
                    <div style="width: 20px; height: 20px; background: ${colors[key]}; border-radius: 4px;"></div>
                    <span>${key}: ${colors[key]}</span>
                `;
                displayDiv.appendChild(colorDiv);
            }
            
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '7. Object.keys and Object.values',
        `const product = {
    id: 101,
    name: "Laptop",
    price: 999.99,
    inStock: true
};`,
        'Run Example 7',
        function() {
            const product = {
                id: 101,
                name: "Laptop",
                price: 999.99,
                inStock: true
            };
            addMessage('Object Methods:');
            const keys = Object.keys(product);
            const values = Object.values(product);
            addMessage('Object.keys: ' + keys.join(', '));
            addMessage('Object.values: ' + values.join(', '));
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #e6f7ff; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #3498db;';
            displayDiv.innerHTML = `
                <div style="color: #3498db; font-weight: bold; margin-bottom: 5px;">Object Analysis:</div>
                <div>Keys: ${keys.join(', ')}</div>
                <div>Values: ${values.join(', ')}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '8. JSON Stringify',
        `const user = {
    username: "sharmaake",
    email: "sharmaakeabdisaid139@gmail.com",
    active: true,
    lastLogin: "2024-12-19"
};`,
        'Run Example 8',
        function() {
            const user = {
                username: "sharmaake",
                email: "sharmaakeabdisaid139@gmail.com",
                active: true,
                lastLogin: "2024-12-19"
            };
            const jsonString = JSON.stringify(user, null, 2);
            addMessage('JSON String:');
            addMessage(jsonString);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #f0f0f0; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #7f8c8d; font-family: monospace; white-space: pre-wrap; font-size: 14px;';
            displayDiv.textContent = jsonString;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter7.appendChild(createExample(
        '9. JSON Parse',
        `const jsonData = '{"name":"Sharmaake","age":22,"city":"Mogadishu"}';`,
        'Run Example 9',
        function() {
            const jsonData = '{"name":"Sharmaake","age":22,"city":"Mogadishu"}';
            const obj = JSON.parse(jsonData);
            addMessage('Parsed Object:');
            addMessage('Name: ' + obj.name);
            addMessage('Age: ' + obj.age);
            addMessage('City: ' + obj.city);
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #e8f8f5; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #1abc9c;';
            displayDiv.innerHTML = `
                <div style="color: #1abc9c; font-weight: bold; margin-bottom: 5px;">Parsed Object:</div>
                <div>Name: ${obj.name}</div>
                <div>Age: ${obj.age}</div>
                <div>City: ${obj.city}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    container.appendChild(chapter7);
}


// CHAPTER 8 EXAMPLES (9 Examples)
// ============================================
function createChapter8Examples(container) {
    const chapter8 = document.createElement('div');
    chapter8.id = 'ch8Content';
    chapter8.className = 'chapter-content';
    chapter8.style.cssText = 'display: none;';
    
    chapter8.appendChild(createExample(
        '1. getElementById',
        `const element = document.getElementById('demo');
element.textContent = "Text changed";
element.style.color = "blue";`,
        'Run Example 1',
        function() {
            const demoDiv = document.createElement('div');
            demoDiv.id = 'demo';
            demoDiv.textContent = 'Original Text';
            demoDiv.style.cssText = 'padding: 15px; margin: 15px 0; background: #f8f9fa; border-radius: 8px; border: 2px solid #ddd; text-align: center;';
            this.parentNode.appendChild(demoDiv);
            
            setTimeout(() => {
                const element = document.getElementById('demo');
                element.textContent = "Text changed with JavaScript!";
                element.style.color = "#667eea";
                element.style.fontWeight = "bold";
                element.style.borderColor = "#667eea";
                element.style.background = "#e8f4fc";
            }, 500);
        }
    ));
    
    chapter8.appendChild(createExample(
        '2. querySelector',
        `const firstDiv = document.querySelector('div');
const firstButton = document.querySelector('button');`,
        'Run Example 2',
        function() {
            const divCount = document.querySelectorAll('div').length;
            const buttonCount = document.querySelectorAll('button').length;
            
            const displayDiv = document.createElement('div');
            displayDiv.style.cssText = 'background: #f8f9fa; padding: 15px; border-radius: 10px; margin-top: 10px; border-left: 4px solid #764ba2;';
            displayDiv.innerHTML = `
                <div style="color: #764ba2; font-weight: bold; margin-bottom: 5px;">Query Results:</div>
                <div>Div Elements: ${divCount}</div>
                <div>Button Elements: ${buttonCount}</div>
            `;
            this.parentNode.appendChild(displayDiv);
        }
    ));
    
    chapter8.appendChild(createExample(
        '3. querySelectorAll',
        `const allParagraphs = document.querySelectorAll('p');
allParagraphs.forEach(p => {
    p.style.border = "1px solid blue";
});`,
        'Run Example 3',
        function() {
            const container = document.createElement('div');
            container.style.cssText = 'margin: 15px 0;';
            
            for (let i = 1; i <= 3; i++) {
                const p = document.createElement('p');
                p.textContent = `Paragraph ${i}`;
                p.style.cssText = 'padding: 12px; margin: 8px 0; background: #f8f9fa; border-radius: 6px; border: 1px solid #ddd;';
                container.appendChild(p);
            }
            
            this.parentNode.appendChild(container);
            
            const allParagraphs = document.querySelectorAll('p');
            allParagraphs.forEach(p => {
                p.style.border = "2px solid #667eea";
            });
        }
    ));
    
    chapter8.appendChild(createExample(
        '4. createElement',
        `const newDiv = document.createElement('div');
newDiv.textContent = "New Element Created";
document.body.appendChild(newDiv);`,
        'Run Example 4',
        function() {
            const newDiv = document.createElement('div');
            newDiv.textContent = "New Element Created with JavaScript!";
            newDiv.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 20px; margin: 15px 0; border-radius: 12px; text-align: center;';
            this.parentNode.appendChild(newDiv);
        }
    ));
    
    chapter8.appendChild(createExample(
        '5. innerHTML vs textContent',
        `// textContent sets plain text
div1.textContent = "<strong>Text</strong>";
// innerHTML parses HTML
div2.innerHTML = "<strong>HTML</strong>";`,
        'Run Example 5',
        function() {
            const container = document.createElement('div');
            container.style.cssText = 'display: flex; gap: 20px; margin: 15px 0;';
            
            const div1 = document.createElement('div');
            div1.style.cssText = 'flex: 1; padding: 20px; background: #f8f9fa; border-radius: 10px; border: 2px solid #e74c3c; text-align: center;';
            div1.textContent = "<strong>Using textContent</strong>";
            
            const div2 = document.createElement('div');
            div2.style.cssText = 'flex: 1; padding: 20px; background: #f8f9fa; border-radius: 10px; border: 2px solid #2ecc71; text-align: center;';
            div2.innerHTML = "<strong>Using innerHTML</strong>";
            
            container.appendChild(div1);
            container.appendChild(div2);
            this.parentNode.appendChild(container);
        }
    ));
    
    chapter8.appendChild(createExample(
        '6. classList Methods',
        `element.classList.add('active');
element.classList.remove('old-class');
element.classList.toggle('hidden');`,
        'Run Example 6',
        function() {
            const demoElement = document.createElement('div');
            demoElement.textContent = 'ClassList Demo - Click to toggle classes';
            demoElement.style.cssText = 'padding: 25px; margin: 15px 0; background: #f8f9fa; border-radius: 12px; border: 2px solid #ddd; text-align: center; cursor: pointer; transition: all 0.3s;';
            
            let isActive = false;
            demoElement.onclick = function() {
                if (!isActive) {
                    this.classList.add('active');
                    this.style.background = '#e8f4fc';
                    this.style.borderColor = '#667eea';
                    this.style.color = '#667eea';
                    this.style.fontWeight = 'bold';
                    this.textContent = 'ClassList Demo - ACTIVE (Click to toggle)';
                    isActive = true;
                } else {
                    this.classList.remove('active');
                    this.style.background = '#f8f9fa';
                    this.style.borderColor = '#ddd';
                    this.style.color = '#333';
                    this.style.fontWeight = 'normal';
                    this.textContent = 'ClassList Demo - INACTIVE (Click to toggle)';
                    isActive = false;
                }
            };
            
            this.parentNode.appendChild(demoElement);
        }
    ));
    
    chapter8.appendChild(createExample(
        '7. Style Manipulation',
        `element.style.backgroundColor = "blue";
element.style.color = "white";
element.style.fontSize = "20px";
element.style.padding = "15px";`,
        'Run Example 7',
        function() {
            const styleBox = document.createElement('div');
            styleBox.textContent = "Style Manipulation Example";
            styleBox.style.cssText = 'padding: 20px; margin: 15px 0; background: #f8f9fa; border: 2px solid #ddd; text-align: center; border-radius: 10px; cursor: pointer; transition: all 0.5s;';
            
            let originalStyle = true;
            styleBox.onclick = function() {
                if (originalStyle) {
                    this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                    this.style.color = 'white';
                    this.style.fontSize = '22px';
                    this.style.padding = '30px';
                    this.style.border = '2px solid #2c3e50';
                    this.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
                    this.style.transform = 'scale(1.02)';
                    this.textContent = 'Styles Changed! (Click again)';
                    originalStyle = false;
                } else {
                    this.style.background = '#f8f9fa';
                    this.style.color = '#333';
                    this.style.fontSize = '16px';
                    this.style.padding = '20px';
                    this.style.border = '2px solid #ddd';
                    this.style.boxShadow = 'none';
                    this.style.transform = 'scale(1)';
                    this.textContent = 'Style Manipulation Example';
                    originalStyle = true;
                }
            };
            
            this.parentNode.appendChild(styleBox);
        }
    ));
    
    chapter8.appendChild(createExample(
        '8. Attribute Manipulation',
        `element.setAttribute('id', 'new-id');
element.getAttribute('class');
element.hasAttribute('data-custom');`,
        'Run Example 8',
        function() {
            const attrDemo = document.createElement('div');
            attrDemo.textContent = "Attribute Demo - Click to see attributes";
            attrDemo.style.cssText = 'padding: 20px; margin: 15px 0; background: #f8f9fa; border: 2px solid #ddd; text-align: center; border-radius: 10px; cursor: pointer;';
            
            attrDemo.setAttribute('id', 'demo-element');
            attrDemo.setAttribute('data-custom', 'custom-value-123');
            attrDemo.setAttribute('data-info', 'JavaScript DOM Example');
            
            attrDemo.onclick = function() {
                const id = this.getAttribute('id');
                const custom = this.getAttribute('data-custom');
                const hasCustom = this.hasAttribute('data-custom');
                const hasInfo = this.hasAttribute('data-info');
                
                const infoDiv = document.createElement('div');
                infoDiv.style.cssText = 'background: #e8f4fc; padding: 15px; border-radius: 8px; margin-top: 10px; border-left: 4px solid #f39c12;';
                infoDiv.innerHTML = `
                    <div style="color: #f39c12; font-weight: bold; margin-bottom: 5px;">Attributes:</div>
                    <div>ID: ${id}</div>
                    <div>data-custom: ${custom}</div>
                    <div>Has data-custom? ${hasCustom}</div>
                    <div>Has data-info? ${hasInfo}</div>
                `;
                
                if (!this.hasAttribute('data-clicked')) {
                    this.appendChild(infoDiv);
                    this.setAttribute('data-clicked', 'true');
                }
            };
            
            this.parentNode.appendChild(attrDemo);
        }
    ));
    
    chapter8.appendChild(createExample(
        '9. Remove Element',
        `const element = document.getElementById('to-remove');
element.parentNode.removeChild(element);`,
        'Run Example 9',
        function() {
            const toRemove = document.createElement('div');
            toRemove.id = 'to-remove';
            toRemove.textContent = 'This element will be removed in 3 seconds...';
            toRemove.style.cssText = 'padding: 20px; margin: 15px 0; background: #ffe6e6; border: 2px solid #e74c3c; border-radius: 10px; text-align: center; color: #e74c3c; font-weight: bold;';
            
            this.parentNode.appendChild(toRemove);
            
            const countdown = document.createElement('div');
            countdown.style.cssText = 'color: #e74c3c; font-weight: bold; text-align: center; margin: 10px 0;';
            this.parentNode.appendChild(countdown);
            
            let seconds = 3;
            const timer = setInterval(() => {
                countdown.textContent = `Removing in: ${seconds} seconds`;
                seconds--;
                
                if (seconds < 0) {
                    clearInterval(timer);
                    if (toRemove.parentNode) {
                        toRemove.parentNode.removeChild(toRemove);
                        countdown.textContent = 'Element removed successfully!';
                        countdown.style.color = '#27ae60';
                    }
                }
            }, 1000);
        }
    ));
    
    container.appendChild(chapter8);
}


// CHAPTER 9 EXAMPLES (9 Examples)
// ============================================
function createChapter9Examples(container) {
    const chapter9 = document.createElement('div');
    chapter9.id = 'ch9Content';
    chapter9.className = 'chapter-content';
    chapter9.style.cssText = 'display: none;';
    
    chapter9.appendChild(createExample(
        '1. Click Event',
        `button.addEventListener('click', function() {
    this.textContent = "Clicked!";
    this.style.background = "blue";
});`,
        'Run Example 1',
        function() {
            const clickBtn = document.createElement('button');
            clickBtn.textContent = "Click Me";
            clickBtn.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 16px 32px; border-radius: 10px; cursor: pointer; margin: 15px 0; font-size: 18px; font-weight: 600; transition: all 0.3s;';
            
            let clickCount = 0;
            clickBtn.addEventListener('click', function() {
                clickCount++;
                this.textContent = `Clicked ${clickCount} times!`;
                this.style.background = clickCount % 2 === 0 ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'linear-gradient(135deg, #e74c3c, #c0392b)';
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
            
            this.parentNode.appendChild(clickBtn);
        }
    ));
    
    chapter9.appendChild(createExample(
        '2. Mouse Events',
        `element.addEventListener('mouseover', function() {
    this.style.background = "blue";
});
element.addEventListener('mouseout', function() {
    this.style.background = "white";
});`,
        'Run Example 2',
        function() {
            const mouseBox = document.createElement('div');
            mouseBox.textContent = "Hover Over Me";
            mouseBox.style.cssText = 'padding: 30px; margin: 15px 0; background: #f8f9fa; border: 2px solid #ddd; text-align: center; border-radius: 12px; cursor: pointer; transition: all 0.3s;';
            
            mouseBox.addEventListener('mouseover', function() {
                this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                this.style.color = 'white';
                this.style.borderColor = '#2c3e50';
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
                this.textContent = 'Mouse Over!';
            });
            
            mouseBox.addEventListener('mouseout', function() {
                this.style.background = '#f8f9fa';
                this.style.color = '#333';
                this.style.borderColor = '#ddd';
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
                this.textContent = 'Hover Over Me';
            });
            
            this.parentNode.appendChild(mouseBox);
        }
    ));
    
    chapter9.appendChild(createExample(
        '3. Keyboard Events',
        `document.addEventListener('keydown', function(e) {
    console.log("Key pressed:", e.key);
});`,
        'Run Example 3',
        function() {
            const keyInfo = document.createElement('div');
            keyInfo.innerHTML = `
                <div style="margin-bottom: 10px; font-weight: bold;">Press any key...</div>
                <div id="keyDisplay" style="color: #667eea; font-size: 20px; margin-top: 10px; padding: 15px; background: #f8f9fa; border-radius: 8px; border: 2px solid #ddd; min-height: 60px; display: flex; align-items: center; justify-content: center;">
                    Waiting for key press...
                </div>
            `;
            keyInfo.style.cssText = 'padding: 20px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0; text-align: center;';
            
            this.parentNode.appendChild(keyInfo);
            
            const keyDisplay = document.getElementById('keyDisplay');
            const keyHistory = [];
            
            document.addEventListener('keydown', function(e) {
                keyHistory.push(e.key);
                if (keyHistory.length > 5) keyHistory.shift();
                
                keyDisplay.innerHTML = `
                    <div style="margin-bottom: 10px;">
                        <div>Key: <span style="color: #667eea; font-weight: bold;">${e.key}</span></div>
                        <div>Code: <span style="color: #764ba2;">${e.code}</span></div>
                    </div>
                    <div style="font-size: 14px; color: #666;">
                        Recent: ${keyHistory.join(', ')}
                    </div>
                `;
                keyDisplay.style.borderColor = '#667eea';
                keyDisplay.style.background = '#e8f4fc';
                
                setTimeout(() => {
                    keyDisplay.style.borderColor = '#ddd';
                    keyDisplay.style.background = '#f8f9fa';
                }, 300);
            });
        }
    ));
    
    chapter9.appendChild(createExample(
        '4. Input Event',
        `input.addEventListener('input', function(e) {
    console.log("Input value:", e.target.value);
});`,
        'Run Example 4',
        function() {
            const inputDemo = document.createElement('div');
            inputDemo.style.cssText = 'padding: 20px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const inputField = document.createElement('input');
            inputField.type = 'text';
            inputField.placeholder = "Type something here...";
            inputField.style.cssText = 'width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box; transition: all 0.3s;';
            
            const counter = document.createElement('div');
            counter.innerHTML = '<span style="color: #667eea; font-weight: bold;">Characters: 0</span>';
            counter.style.cssText = 'margin-top: 15px; padding: 10px; background: #f8f9fa; border-radius: 8px; text-align: center;';
            
            const preview = document.createElement('div');
            preview.innerHTML = '<span style="color: #666;">Preview: </span><span id="previewText" style="color: #764ba2;"></span>';
            preview.style.cssText = 'margin-top: 10px; padding: 10px; background: #fff9e6; border-radius: 8px;';
            
            inputField.addEventListener('input', function(e) {
                const length = e.target.value.length;
                counter.innerHTML = `<span style="color: #667eea; font-weight: bold;">Characters: ${length}</span>`;
                
                const previewText = document.getElementById('previewText');
                if (previewText) {
                    previewText.textContent = e.target.value || '(empty)';
                }
                
                if (length === 0) {
                    inputField.style.borderColor = '#ddd';
                } else if (length < 5) {
                    inputField.style.borderColor = '#e74c3c';
                } else if (length < 10) {
                    inputField.style.borderColor = '#f39c12';
                } else {
                    inputField.style.borderColor = '#27ae60';
                }
            });
            
            inputDemo.appendChild(inputField);
            inputDemo.appendChild(counter);
            inputDemo.appendChild(preview);
            this.parentNode.appendChild(inputDemo);
        }
    ));
    
    chapter9.appendChild(createExample(
        '5. Focus/Blur Events',
        `input.addEventListener('focus', function() {
    this.style.borderColor = "blue";
});
input.addEventListener('blur', function() {
    this.style.borderColor = "gray";
});`,
        'Run Example 5',
        function() {
            const focusDemo = document.createElement('div');
            focusDemo.style.cssText = 'padding: 20px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const focusInput = document.createElement('input');
            focusInput.type = 'text';
            focusInput.placeholder = "Click here to focus, then click away";
            focusInput.style.cssText = 'width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box; transition: all 0.3s;';
            
            const status = document.createElement('div');
            status.id = 'focusStatus';
            status.innerHTML = '<span style="color: #666;">Status: Not focused</span>';
            status.style.cssText = 'margin-top: 15px; padding: 12px; background: #f8f9fa; border-radius: 8px; text-align: center;';
            
            focusInput.addEventListener('focus', function() {
                this.style.borderColor = "#667eea";
                this.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
                this.style.background = "#f8fafc";
                document.getElementById('focusStatus').innerHTML = '<span style="color: #667eea; font-weight: bold;">Status: INPUT FOCUSED</span>';
            });
            
            focusInput.addEventListener('blur', function() {
                this.style.borderColor = "#ddd";
                this.style.boxShadow = "none";
                this.style.background = "white";
                document.getElementById('focusStatus').innerHTML = '<span style="color: #e74c3c; font-weight: bold;">Status: INPUT BLURRED</span>';
            });
            
            focusDemo.appendChild(focusInput);
            focusDemo.appendChild(status);
            this.parentNode.appendChild(focusDemo);
        }
    ));
    
    chapter9.appendChild(createExample(
        '6. Form Submit Event',
        `form.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log("Form submitted");
});`,
        'Run Example 6',
        function() {
            const formDemo = document.createElement('form');
            formDemo.style.cssText = 'padding: 25px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const nameInput = document.createElement('input');
            nameInput.type = 'text';
            nameInput.placeholder = "Your Name";
            nameInput.required = true;
            nameInput.style.cssText = 'width: 100%; padding: 15px; margin-bottom: 15px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;';
            
            const emailInput = document.createElement('input');
            emailInput.type = 'email';
            emailInput.placeholder = "Your Email";
            emailInput.required = true;
            emailInput.style.cssText = 'width: 100%; padding: 15px; margin-bottom: 20px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box;';
            
            const submitBtn = document.createElement('button');
            submitBtn.type = 'submit';
            submitBtn.textContent = "Submit Form";
            submitBtn.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 16px 32px; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: 600; width: 100%; transition: all 0.3s;';
            
            const resultDiv = document.createElement('div');
            resultDiv.id = 'formResult';
            resultDiv.style.cssText = 'margin-top: 20px; padding: 15px; border-radius: 8px; display: none;';
    
            formDemo.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = nameInput.value;
                const email = emailInput.value;
                
                if (name && email) {
                    resultDiv.style.display = 'block';
                    resultDiv.style.background = '#e8f8f5';
                    resultDiv.style.border = '2px solid #1abc9c';
                    resultDiv.innerHTML = `
                        <div style="color: #1abc9c; font-weight: bold; margin-bottom: 10px;">Form Submitted Successfully!</div>
                        <div>Name: ${name}</div>
                        <div>Email: ${email}</div>
                        <div style="margin-top: 10px; color: #666; font-size: 14px;">(This is a simulation - no data is actually sent)</div>
                    `;
                    
                    setTimeout(() => {
                        nameInput.value = '';
                        emailInput.value = '';
                        resultDiv.style.display = 'none';
                    }, 3000);
                } else {
                    resultDiv.style.display = 'block';
                    resultDiv.style.background = '#ffe6e6';
                    resultDiv.style.border = '2px solid #e74c3c';
                    resultDiv.innerHTML = '<div style="color: #e74c3c; font-weight: bold;">Please fill in all fields</div>';
                }
            });
            
            formDemo.appendChild(nameInput);
            formDemo.appendChild(emailInput);
            formDemo.appendChild(submitBtn);
            formDemo.appendChild(resultDiv);
            this.parentNode.appendChild(formDemo);
        }
    ));
    
    chapter9.appendChild(createExample(
        '7. Event Delegation',
        `parent.addEventListener('click', function(e) {
    if(e.target.tagName === 'BUTTON') {
        console.log("Button clicked:", e.target.textContent);
    }
});`,
        'Run Example 7',
        function() {
            const delegationDemo = document.createElement('div');
            delegationDemo.style.cssText = 'padding: 25px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const buttonContainer = document.createElement('div');
            buttonContainer.id = 'buttonContainer';
            buttonContainer.style.cssText = 'display: flex; gap: 15px; flex-wrap: wrap; padding: 20px; background: #f8f9fa; border-radius: 8px;';
            
            for (let i = 1; i <= 5; i++) {
                const btn = document.createElement('button');
                btn.textContent = `Button ${i}`;
                btn.dataset.id = i;
                btn.style.cssText = `
                    background: linear-gradient(135deg, ${i % 2 === 0 ? '#667eea' : '#764ba2'}, ${i % 2 === 0 ? '#764ba2' : '#9b59b6'});
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s;
                    flex: 1;
                    min-width: 120px;
                `;
                buttonContainer.appendChild(btn);
            }
            
            const clickCounter = document.createElement('div');
            clickCounter.id = 'clickCounter';
            clickCounter.style.cssText = 'margin-top: 20px; padding: 15px; background: #e8f4fc; border-radius: 8px; border: 2px solid #667eea; text-align: center;';
            clickCounter.innerHTML = '<span style="color: #667eea; font-weight: bold;">No buttons clicked yet</span>';
            
            const clicks = { total: 0 };
            
            buttonContainer.addEventListener('click', function(e) {
                if(e.target.tagName === 'BUTTON') {
                    const buttonId = e.target.dataset.id;
                    clicks.total++;
                    
                    if (!clicks[buttonId]) {
                        clicks[buttonId] = 0;
                    }
                    clicks[buttonId]++;
                    
                    e.target.style.transform = 'scale(0.95)';
                    e.target.style.opacity = '0.8';
                    
                    setTimeout(() => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.opacity = '1';
                    }, 150);
                    
                    clickCounter.innerHTML = `
                        <div style="color: #667eea; font-weight: bold; margin-bottom: 5px;">
                            Click Statistics
                        </div>
                        <div style="font-size: 14px;">
                            Total clicks: ${clicks.total} | 
                            Button ${buttonId}: ${clicks[buttonId]} time(s)
                        </div>
                    `;
                }
            });
            
            delegationDemo.appendChild(buttonContainer);
            delegationDemo.appendChild(clickCounter);
            this.parentNode.appendChild(delegationDemo);
        }
    ));
    
    chapter9.appendChild(createExample(
        '8. Prevent Default',
        `link.addEventListener('click', function(e) {
    e.preventDefault();
    console.log("Default action prevented");
});`,
        'Run Example 8',
        function() {
            const preventDemo = document.createElement('div');
            preventDemo.style.cssText = 'padding: 25px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const demoLink = document.createElement('a');
            demoLink.href = '#';
            demoLink.innerHTML = 'Click Me (Default action prevented)';
            demoLink.style.cssText = `
                color: #667eea;
                text-decoration: none;
                padding: 16px 30px;
                background: white;
                border-radius: 8px;
                display: inline-block;
                cursor: pointer;
                border: 2px solid #667eea;
                font-weight: 600;
                transition: all 0.3s;
            `;
            
            const resultDiv = document.createElement('div');
            resultDiv.id = 'preventResult';
            resultDiv.style.cssText = 'margin-top: 20px; padding: 15px; border-radius: 8px; display: none; text-align: center;';
            
            let clickCount = 0;
            
            demoLink.addEventListener('click', function(e) {
                e.preventDefault();
                clickCount++;
                
                this.style.background = clickCount % 2 === 0 ? '#667eea' : '#764ba2';
                this.style.color = 'white';
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.3)';
                
                resultDiv.style.display = 'block';
                resultDiv.style.background = clickCount % 2 === 0 ? '#e8f4fc' : '#f0e6ff';
                resultDiv.style.border = `2px solid ${clickCount % 2 === 0 ? '#667eea' : '#764ba2'}`;
                resultDiv.innerHTML = `
                    <div style="color: ${clickCount % 2 === 0 ? '#667eea' : '#764ba2'}; font-weight: bold; margin-bottom: 10px;">
                        Default behavior prevented!
                    </div>
                    <div style="color: #666;">
                        Link clicked ${clickCount} time(s) without navigating
                    </div>
                `;
                
                setTimeout(() => {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = 'none';
                }, 300);
            });
            
            preventDemo.appendChild(demoLink);
            preventDemo.appendChild(resultDiv);
            this.parentNode.appendChild(preventDemo);
        }
    ));
    
    chapter9.appendChild(createExample(
        '9. Event Bubbling',
        `child.addEventListener('click', function(e) {
    e.stopPropagation();
    console.log("Child clicked");
});
parent.addEventListener('click', function() {
    console.log("Parent clicked");
});`,
        'Run Example 9',
        function() {
            const bubblingDemo = document.createElement('div');
            bubblingDemo.style.cssText = 'padding: 25px; margin: 15px 0; background: white; border-radius: 12px; border: 2px solid #e2e8f0;';
            
            const parentDiv = document.createElement('div');
            parentDiv.id = 'parentDiv';
            parentDiv.style.cssText = 'padding: 40px; background: #e8f4fc; border: 3px solid #667eea; border-radius: 12px; margin-bottom: 10px; position: relative;';
            parentDiv.innerHTML = '<div style="color: #667eea; font-weight: bold; text-align: center;">PARENT DIV (click me)</div>';
            
            const childDiv = document.createElement('div');
            childDiv.id = 'childDiv';
            childDiv.style.cssText = 'padding: 30px; background: #f0e6ff; border: 3px solid #764ba2; border-radius: 10px; margin: 20px auto; max-width: 300px; cursor: pointer;';
            childDiv.innerHTML = '<div style="color: #764ba2; font-weight: bold; text-align: center;">CHILD DIV (click me - stops bubbling)</div>';
            
            parentDiv.appendChild(childDiv);
            
            const logDiv = document.createElement('div');
            logDiv.id = 'bubbleLog';
            logDiv.style.cssText = 'margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px; border: 1px solid #ddd; min-height: 100px; font-family: monospace; font-size: 14px;';
            logDiv.innerHTML = '<div style="color: #666;">Event log will appear here...</div>';
            
            let logMessages = [];
            
            function updateLog() {
                logDiv.innerHTML = '<div style="color: #333; font-weight: bold; margin-bottom: 10px;">Event Log:</div>' +
                    logMessages.slice(-5).map(msg => 
                        `<div style="margin: 5px 0; padding: 5px; background: ${msg.includes('PARENT') ? '#e8f4fc' : '#f0e6ff'}; border-radius: 4px;">
                            ${msg}
                        </div>`
                    ).join('');
            }
            
            parentDiv.addEventListener('click', function() {
                logMessages.push(`[${new Date().toLocaleTimeString()}] PARENT clicked (bubbling)`);
                updateLog();
                this.style.background = '#d6e4ff';
                
                setTimeout(() => {
                    this.style.background = '#e8f4fc';
                }, 500);
            });
            
            childDiv.addEventListener('click', function(e) {
                e.stopPropagation();
                logMessages.push(`[${new Date().toLocaleTimeString()}] CHILD clicked (bubbling STOPPED)`);
                updateLog();
                this.style.background = '#e6d6ff';
                
                setTimeout(() => {
                    this.style.background = '#f0e6ff';
                }, 500);
            });
            
            bubblingDemo.appendChild(parentDiv);
            bubblingDemo.appendChild(logDiv);
            this.parentNode.appendChild(bubblingDemo);
        }
    ));
    
    container.appendChild(chapter9);
}

function createExample(title, code, buttonText, clickHandler) {
    const example = document.createElement('div');
    example.style.cssText = 'background: white; border-radius: 16px; padding: 25px; margin-bottom: 20px; border: 1px solid #e2e8f0; box-shadow: 0 5px 20px rgba(0,0,0,0.05); transition: all 0.3s;';
    
    example.onmouseover = function() {
        this.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
        this.style.transform = 'translateY(-3px)';
    };
    
    example.onmouseout = function() {
        this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        this.style.transform = 'translateY(0)';
    };
    
    const exampleTitle = document.createElement('h3');
    exampleTitle.innerHTML = title;
    exampleTitle.style.cssText = 'color: #2c3e50; margin-bottom: 15px; font-size: 20px; font-weight: 600;';
    
    const codeBlock = document.createElement('div');
    codeBlock.textContent = code;
    codeBlock.style.cssText = 'background: #0f172a; color: #cbd5e1; padding: 20px; border-radius: 10px; font-family: "Courier New", monospace; font-size: 14px; margin-bottom: 20px; white-space: pre-wrap; overflow-x: auto; border: 1px solid #1e293b; line-height: 1.6;';
    
    const runBtn = document.createElement('button');
    runBtn.textContent = buttonText;
    runBtn.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 14px 28px; border-radius: 10px; cursor: pointer; font-size: 16px; font-weight: 600; transition: all 0.3s;';
    
    runBtn.onmouseover = function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
    };
    
    runBtn.onmouseout = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    };
    
    runBtn.onclick = function(e) {
        clickHandler.call(this, e);
        this.style.background = 'linear-gradient(135deg, #764ba2, #9b59b6)';
        setTimeout(() => {
            this.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        }, 300);
    };
    
    example.appendChild(exampleTitle);
    example.appendChild(codeBlock);
    example.appendChild(runBtn);
    
    return example;
}


// PART 2 EXAMPLES
// ============================================
function runPart2Examples() {
    addMessage('=== PART 2: OBJECT MANIPULATION EXAMPLES ===');
    
    const resultsContainer = document.createElement('div');
    resultsContainer.style.cssText = 'background: white; border-radius: 16px; padding: 30px; margin: 20px 0; border: 2px solid #667eea; box-shadow: 0 10px 30px rgba(102, 126, 234, 0.1);';
    resultsContainer.innerHTML = '<h3 style="color: #667eea; margin-bottom: 20px; font-size: 24px;">Part 2 Results</h3>';
    
    main.appendChild(resultsContainer);
    
    // 1: House object
    addMessage('1. HOUSE OBJECT:');
    let house = {
        owner: "Sharmaake Abdi",
        location: "Mogadishu",
        rooms: 4
    };
    addMessage("Owner: " + house.owner);
    addMessage("Location: " + house.location);
    addMessage("Rooms: " + house.rooms);
    
    const houseDiv = document.createElement('div');
    houseDiv.style.cssText = 'background: #e8f4fc; padding: 15px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #667eea;';
    houseDiv.innerHTML = `
        <div style="color: #667eea; font-weight: bold; margin-bottom: 10px;">House Object</div>
        <div>Owner: ${house.owner}</div>
        <div>Location: ${house.location}</div>
        <div>Rooms: ${house.rooms}</div>
    `;
    resultsContainer.appendChild(houseDiv);

    // 2: Employee object
    addMessage('2. EMPLOYEE OBJECT:');
    let employee = {
        fullName: "Sharmaake Abdisaid",
        position: "NETWORKING & security",
        salary: 2500
    };
    addMessage("Full Name: " + employee.fullName);
    addMessage("Position: " + employee.position);
    addMessage("Salary: $" + employee.salary);
    
    const employeeDiv = document.createElement('div');
    employeeDiv.style.cssText = 'background: #f0e6ff; padding: 15px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #764ba2;';
    employeeDiv.innerHTML = `
        <div style="color: #764ba2; font-weight: bold; margin-bottom: 10px;">Employee Object</div>
        <div>Full Name: ${employee.fullName}</div>
        <div>Position: ${employee.position}</div>
        <div>Salary: $${employee.salary}</div>
    `;
    resultsContainer.appendChild(employeeDiv);

    // 3: Constructor Function
    addMessage('3. CAR OBJECT (Constructor):');
    function Car(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    let car3 = new Car("Toyota", "Camry", 2024);
    addMessage("Brand: " + car3.brand);
    addMessage("Model: " + car3.model);
    addMessage("Year: " + car3.year);
    
    const carDiv = document.createElement('div');
    carDiv.style.cssText = 'background: #ffe6e6; padding: 15px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #e74c3c;';
    carDiv.innerHTML = `
        <div style="color: #e74c3c; font-weight: bold; margin-bottom: 10px;">Car Object (Constructor)</div>
        <div>Brand: ${car3.brand}</div>
        <div>Model: ${car3.model}</div>
        <div>Year: ${car3.year}</div>
    `;
    resultsContainer.appendChild(carDiv);

    // 4: Laptop object
    addMessage('4. LAPTOP OBJECT:');
    let laptop = {
        name: "Dell XPS",
        processor: "Core i7",
        year: 2024
    };
    addMessage("Name: " + laptop.name);
    addMessage("Processor: " + laptop.processor);
    addMessage("Year: " + laptop.year);
    
    const laptopDiv = document.createElement('div');
    laptopDiv.style.cssText = 'background: #fff9e6; padding: 15px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #f39c12;';
    laptopDiv.innerHTML = `
        <div style="color: #f39c12; font-weight: bold; margin-bottom: 10px;">Laptop Object</div>
        <div>Name: ${laptop.name}</div>
        <div>Processor: ${laptop.processor}</div>
        <div>Year: ${laptop.year}</div>
    `;
    resultsContainer.appendChild(laptopDiv);

    // 5: Countries array
    addMessage('5. COUNTRIES LIST:');
    let countries = [
        { name: "Somalia", capital: "Mogadishu", population: 17000000 },
        { name: "Kenya", capital: "Nairobi", population: 54000000 },
        { name: "Ethiopia", capital: "Addis Ababa", population: 120000000 },
        { name: "Egypt", capital: "Cairo", population: 104000000 }
    ];
    
    const countriesDiv = document.createElement('div');
    countriesDiv.style.cssText = 'background: #e8f8f5; padding: 15px; border-radius: 10px; margin-bottom: 15px; border-left: 4px solid #1abc9c;';
    countriesDiv.innerHTML = '<div style="color: #1abc9c; font-weight: bold; margin-bottom: 10px;">Countries List</div>';
    
    countries.forEach((country, index) => {
        addMessage(`Country: ${country.name}`);
        addMessage(`Capital: ${country.capital}`);
        addMessage(`Population: ${country.population.toLocaleString()}`);
        
        const countryDiv = document.createElement('div');
        countryDiv.style.cssText = 'padding: 10px; margin: 5px 0; background: white; border-radius: 6px; border: 1px solid #ddd;';
        countryDiv.innerHTML = `
            <div style="font-weight: bold; color: #2c3e50;">${index + 1}. ${country.name}</div>
            <div>Capital: ${country.capital}</div>
            <div>Population: ${country.population.toLocaleString()}</div>
        `;
        countriesDiv.appendChild(countryDiv);
    });
    
    resultsContainer.appendChild(countriesDiv);

    // Object Manipulation Section
    addMessage('=== OBJECT MANIPULATION EXAMPLES ===');
    
    const manipulationDiv = document.createElement('div');
    manipulationDiv.style.cssText = 'background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px; border: 2px dashed #667eea;';
    manipulationDiv.innerHTML = '<div style="color: #667eea; font-weight: bold; margin-bottom: 15px; font-size: 20px;">Object Manipulation</div>';
    
    // 1. Change object property
    addMessage('1. House Object (modified):');
    let houseE = { owner: "Sharmaake", location: "Mogadishu", rooms: 4 };
    houseE.rooms = 5;
    addMessage("Rooms (changed from 4 to 5): " + houseE.rooms);
    
    manipulationDiv.innerHTML += `
        <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #27ae60;">
            <div style="color: #27ae60; font-weight: bold; margin-bottom: 5px;">1. Property Changed</div>
            <div>House rooms changed from 4 to ${houseE.rooms}</div>
        </div>
    `;

    // 2. Add new property
    addMessage('2. Employee Object (with new property):');
    let employeeE = { fullName: "Sharmaake", position: "Developer", salary: 2500 };
    employeeE.department = "IT";
    addMessage("Department (added): " + employeeE.department);
    
    manipulationDiv.innerHTML += `
        <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #3498db;">
            <div style="color: #3498db; font-weight: bold; margin-bottom: 5px;">2. Property Added</div>
            <div>Department added: ${employeeE.department}</div>
        </div>
    `;

    // 3. Method in object
    addMessage('3. Person Object with Method:');
    let person = {
        name: "SHARMAAKE",
        greet: function() {
            return "Hello " + this.name;
        }
    };
    const greeting = person.greet();
    addMessage("Method result: " + greeting);
    
    manipulationDiv.innerHTML += `
        <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #9b59b6;">
            <div style="color: #9b59b6; font-weight: bold; margin-bottom: 5px;">3. Object Method</div>
            <div>${greeting}</div>
        </div>
    `;

    // 4. Loop examples
    addMessage('4.1 for...in Loop (House):');
    let houseLoop = "<div style='margin-top: 10px;'>";
    for (let key in house) {
        addMessage(key + ": " + house[key]);
        houseLoop += `<div>${key}: ${house[key]}</div>`;
    }
    houseLoop += "</div>";
    
    manipulationDiv.innerHTML += `
        <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #e74c3c;">
            <div style="color: #e74c3c; font-weight: bold; margin-bottom: 5px;">4. for...in Loop</div>
            ${houseLoop}
        </div>
    `;

    // 5. JSON creation
    addMessage('5. JSON String (Student):');
    let student = { name: "ABDISAMAD", age: 22, major: "Computer Science" };
    let studentJSON = JSON.stringify(student, null, 2);
    addMessage(studentJSON);
    
    manipulationDiv.innerHTML += `
        <div style="background: #0f172a; color: #cbd5e1; padding: 15px; border-radius: 8px; margin-bottom: 15px; font-family: monospace; font-size: 14px; white-space: pre-wrap;">
            <div style="color: white; font-weight: bold; margin-bottom: 10px;">5. JSON Stringify</div>
            ${studentJSON}
        </div>
    `;

    // 6. JSON to object
    addMessage('6. Object from JSON:');
    let studentObj = JSON.parse(studentJSON);
    addMessage("Name: " + studentObj.name);
    addMessage("Age: " + studentObj.age);
    addMessage("Major: " + studentObj.major);
    
    manipulationDiv.innerHTML += `
        <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #f39c12;">
            <div style="color: #f39c12; font-weight: bold; margin-bottom: 5px;">6. JSON Parse</div>
            <div>Name: ${studentObj.name}</div>
            <div>Age: ${studentObj.age}</div>
            <div>Major: ${studentObj.major}</div>
        </div>
    `;
    
    resultsContainer.appendChild(manipulationDiv);
    
    addMessage('=== END OF PART 2 EXAMPLES ===');
    
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// CONTACT PAGE
// ============================================
function showContact() {
    const page = document.createElement('div');
    page.style.cssText = 'background: white; border-radius: 20px; padding: 40px; margin-bottom: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.08);';
    
    const header = document.createElement('div');
    header.style.cssText = 'text-align: center; margin-bottom: 40px;';
    
    const h1 = document.createElement('h1');
    h1.innerHTML = 'Contact Me';
    h1.style.cssText = 'font-size: 42px; margin-bottom: 15px; font-weight: 700; color: #2c3e50;';
    
    const subtitle = document.createElement('p');
    subtitle.textContent = 'Get in touch for collaboration or questions about the project';
    subtitle.style.cssText = 'color: #64748b; font-size: 18px;';
    
    header.appendChild(h1);
    header.appendChild(subtitle);
    
    const form = document.createElement('form');
    form.style.cssText = 'max-width: 600px; margin: 0 auto;';
    
    const formFields = [
        { type: 'text', id: 'name', placeholder: 'Your Name', required: true },
        { type: 'email', id: 'email', placeholder: 'Your Email', required: true },
        { type: 'text', id: 'subject', placeholder: 'Subject', required: true }
    ];
    
    formFields.forEach(field => {
        const input = document.createElement('input');
        input.type = field.type;
        input.id = field.id;
        input.placeholder = field.placeholder;
        input.required = field.required;
        input.style.cssText = 'width: 100%; padding: 16px 20px; margin-bottom: 20px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 16px; transition: all 0.3s; box-sizing: border-box;';
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#667eea';
            this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = 'none';
        });
        
        form.appendChild(input);
    });
    
    const message = document.createElement('textarea');
    message.id = 'message';
    message.placeholder = 'Your Message';
    message.rows = 5;
    message.style.cssText = 'width: 100%; padding: 16px 20px; margin-bottom: 25px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 16px; transition: all 0.3s; resize: vertical; box-sizing: border-box;';
    
    message.addEventListener('focus', function() {
        this.style.borderColor = '#667eea';
        this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
    });
    
    message.addEventListener('blur', function() {
        this.style.borderColor = '#e2e8f0';
        this.style.boxShadow = 'none';
    });
    
    form.appendChild(message);
    
    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.textContent = 'Send Message';
    submitBtn.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 18px 40px; border-radius: 12px; cursor: pointer; font-size: 16px; font-weight: 600; transition: all 0.3s; width: 100%;';
    
    submitBtn.onmouseover = function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
    };
    
    submitBtn.onmouseout = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    };
    
    submitBtn.onclick = function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const messageText = document.getElementById('message').value;
        
        if (name && email && subject && messageText) {
            addMessage('Message sent successfully!');
            
            const successDiv = document.createElement('div');
            successDiv.style.cssText = 'background: #e8f8f5; color: #1abc9c; padding: 20px; border-radius: 12px; margin-top: 20px; border: 2px solid #1abc9c; text-align: center;';
            successDiv.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 10px;">Message Sent Successfully!</div>
                <div style="color: #666; font-size: 14px;">Thank you for your message. This is a simulation - no data was actually sent.</div>
            `;
            
            form.reset();
            form.appendChild(successDiv);
            
            setTimeout(() => {
                successDiv.remove();
            }, 5000);
        } else {
            addMessage('Please fill in all fields');
            alert('Please fill in all fields');
        }
    };
    
    form.appendChild(submitBtn);
    
    page.appendChild(header);
    page.appendChild(form);
    
    main.appendChild(page);
}

// ============================================
// UPDATED ABOUT PAGE WITH CORRECTIONS
// ============================================
function showAbout() {
    const page = document.createElement('div');
    page.style.cssText = 'background: white; border-radius: 20px; padding: 40px; margin-bottom: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.08);';
    
    const header = document.createElement('div');
    header.style.cssText = 'text-align: center; margin-bottom: 40px;';
    
    const h1 = document.createElement('h1');
    h1.innerHTML = 'About Me';
    h1.style.cssText = 'font-size: 42px; margin-bottom: 15px; font-weight: 700; color: #2c3e50;';
    
    const subtitle = document.createElement('p');
    subtitle.textContent = 'Networking & Security Student | Web Developer';
    subtitle.style.cssText = 'color: #667eea; font-size: 18px; font-weight: 600; margin-bottom: 30px;';
    
    header.appendChild(h1);
    header.appendChild(subtitle);
    
    const mainContent = document.createElement('div');
    mainContent.style.cssText = 'display: grid; grid-template-columns: 1fr 2fr; gap: 40px;';
    
    const leftColumn = document.createElement('div');
    
    const profileCard = document.createElement('div');
    profileCard.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); padding: 30px; border-radius: 20px; text-align: center; color: white; box-shadow: 0 15px 35px rgba(102, 126, 234, 0.2); margin-bottom: 30px;';
    
    const imageContainer = document.createElement('div');
    imageContainer.style.cssText = 'width: 180px; height: 180px; margin: 0 auto 25px; border-radius: 50%; overflow: hidden; border: 4px solid white; box-shadow: 0 10px 25px rgba(0,0,0,0.1);';
    
    // Create img element for profile picture
    const profileImg = document.createElement('img');
    profileImg.src = '1.jpeg';
    profileImg.alt = 'Sharmaake Abdi';
    profileImg.style.cssText = 'width: 100%; height: 100%; object-fit: cover;';
    profileImg.onerror = function() {
        // Fallback if image fails to load
        this.style.display = 'none';
        const initialsDiv = document.createElement('div');
        initialsDiv.textContent = 'SA';
        initialsDiv.style.cssText = 'width: 100%; height: 100%; background: white; color: #667eea; display: flex; align-items: center; justify-content: center; font-size: 72px; font-weight: bold; font-family: "Poppins", sans-serif;';
        imageContainer.appendChild(initialsDiv);
    };
    
    imageContainer.appendChild(profileImg);
    
    const name = document.createElement('h2');
    name.textContent = 'Sharmaake Abdi';
    name.style.cssText = 'font-size: 28px; margin-bottom: 10px; font-weight: 700;';
    
    const id = document.createElement('p');
    id.textContent = 'ID: C6240130';
    id.style.cssText = 'font-size: 18px; opacity: 0.9; margin-bottom: 8px;';

    const university = document.createElement('p');
    university.textContent = 'Jamhuriya University';
    university.style.cssText = 'font-size: 16px; margin-bottom: 5px;';
    
    const className = document.createElement('p');
    className.textContent = 'Networking & Security';
    className.style.cssText = 'font-size: 16px; margin-bottom: 15px;';
    
    // Add class info - NOT a button, just text
    const courseCode = document.createElement('p');
    courseCode.textContent = 'CNS 242 - Advanced JavaScript';
    courseCode.style.cssText = 'font-size: 16px; background: rgba(255,255,255,0.2); padding: 10px; border-radius: 8px; margin-top: 15px; margin-bottom: 15px;';
    
    // Add Teacher Name
    const teacherName = document.createElement('p');
    teacherName.textContent = 'Teacher: Jamila';
    teacherName.style.cssText = 'font-size: 16px; background: rgba(255,255,255,0.15); padding: 10px; border-radius: 8px;';
    
    profileCard.appendChild(imageContainer);
    profileCard.appendChild(name);
    profileCard.appendChild(id);
    profileCard.appendChild(university);
    profileCard.appendChild(className);
    profileCard.appendChild(courseCode);
    profileCard.appendChild(teacherName);
    
    // Travel Links Section with 2 BUTTONS
    const travelLinksCard = document.createElement('div');
    travelLinksCard.style.cssText = 'background: white; padding: 30px; border-radius: 20px; border: 2px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05); margin-bottom: 30px;';
    
    const travelTitle = document.createElement('h3');
    travelTitle.innerHTML = 'Travel Websites';
    travelTitle.style.cssText = 'color: #334155; margin-bottom: 25px; text-align: center; font-size: 22px; font-weight: 600;';
    
    const travelLinks = document.createElement('div');
    travelLinks.style.cssText = 'display: flex; flex-direction: column; gap: 20px;';
    
    // 2 TRAVEL SITES as BUTTONS
    const travelSites = [
      
        {
            name: 'Magical Kenya',
            description: 'Kenya Tourism Board official site',
            link: 'https://www.magicalkenya.com',
            color: '#764ba2'
        }
    ];
    
    travelSites.forEach(site => {
        const travelButton = document.createElement('button');
        travelButton.style.cssText = `
            padding: 20px;
            background: ${site.color}10;
            border-radius: 12px;
            border: 2px solid ${site.color};
            cursor: pointer;
            transition: all 0.3s;
            text-align: left;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        
        travelButton.onmouseover = function() {
            this.style.transform = 'translateX(5px)';
            this.style.background = site.color + '20';
            this.style.boxShadow = `0 5px 15px ${site.color}30`;
        };
        
        travelButton.onmouseout = function() {
            this.style.transform = 'translateX(0)';
            this.style.background = site.color + '10';
            this.style.boxShadow = 'none';
        };
        
        travelButton.onclick = function() {
            addMessage(`Opening ${site.name}...`);
            window.open(site.link, '_blank');
        };
        
        const siteName = document.createElement('div');
        siteName.textContent = site.name;
        siteName.style.cssText = `
            color: ${site.color};
            font-weight: 600;
            font-size: 18px;
        `;
        
        const siteDesc = document.createElement('div');
        siteDesc.textContent = site.description;
        siteDesc.style.cssText = 'color: #64748b; font-size: 14px; line-height: 1.6;';
        
        travelButton.appendChild(siteName);
        travelButton.appendChild(siteDesc);
        travelLinks.appendChild(travelButton);
    });
    
    travelLinksCard.appendChild(travelTitle);
    travelLinksCard.appendChild(travelLinks);
    
    const contactCard = document.createElement('div');
    contactCard.style.cssText = 'background: white; padding: 30px; border-radius: 20px; border: 2px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05);';
    
    const contactTitle = document.createElement('h3');
    contactTitle.innerHTML = 'Contact Information';
    contactTitle.style.cssText = 'color: #334155; margin-bottom: 25px; text-align: center; font-size: 22px; font-weight: 600;';
    
    const contactList = document.createElement('div');
    
    const contacts = [
        { label: 'Email', value: 'sharmaakeabdi139@gmail.com' },
        { label: 'Phone', value: '+252 614790892' },
        { label: 'University', value: 'Jamhuriya University' },
        { label: '', value: 'Networking & Security' },
        { label: 'Student ID', value: 'C6240130' }
    ];
    
    contacts.forEach(contact => {
        const contactItem = document.createElement('div');
        contactItem.style.cssText = 'margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #f1f5f9;';
        
        const label = document.createElement('div');
        label.textContent = contact.label;
        label.style.cssText = 'color: #64748b; font-size: 14px; margin-bottom: 4px;';
        
        const value = document.createElement('div');
        value.textContent = contact.value;
        value.style.cssText = 'color: #334155; font-weight: 500; font-size: 16px;';
        
        contactItem.appendChild(label);
        contactItem.appendChild(value);
        contactList.appendChild(contactItem);
    });
    
    contactCard.appendChild(contactTitle);
    contactCard.appendChild(contactList);
    
    leftColumn.appendChild(profileCard);
    leftColumn.appendChild(travelLinksCard);
    leftColumn.appendChild(contactCard);
    
    const rightColumn = document.createElement('div');
    
    const bioCard = document.createElement('div');
    bioCard.style.cssText = 'background: white; padding: 30px; border-radius: 20px; border: 2px solid #e2e8f0; margin-bottom: 30px; box-shadow: 0 10px 25px rgba(0,0,0,0.05);';
    
    const bioTitle = document.createElement('h3');
    bioTitle.innerHTML = 'About This Project';
    bioTitle.style.cssText = 'color: #334155; margin-bottom: 20px; font-size: 24px; font-weight: 600;';
    
    const bioText = document.createElement('div');
    bioText.innerHTML = `
        <p style="color: #64748b; line-height: 1.8; margin-bottom: 15px;">
           
        <p style="color: #64748b; line-height: 1.8; margin-bottom: 15px;">
         
        </p>
        <ul style="color: #64748b; line-height: 1.8; padding-left: 20px; margin-bottom: 20px;">
            
        </ul>
        <p style="color: #64748b; line-height: 1.8;">
        </p>
    `;
    
    bioCard.appendChild(bioTitle);
    bioCard.appendChild(bioText);
    
    // Skills Section - ONLY HTML, CSS, JavaScript
    const skillsCard = document.createElement('div');
    skillsCard.style.cssText = 'background: white; padding: 30px; border-radius: 20px; border: 2px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05);';
    
    const skillsTitle = document.createElement('h3');
    skillsTitle.innerHTML = 'Technical Skills';
    skillsTitle.style.cssText = 'color: #334155; margin-bottom: 25px; font-size: 22px; font-weight: 600;';
    
    const skillsGrid = document.createElement('div');
    skillsGrid.style.cssText = 'display: grid; grid-template-columns: repeat(1, 1fr); gap: 20px;';
    
    const skills = [
        { name: 'HTML', level: 95, color: '#667eea' },
        { name: 'CSS', level: 88, color: '#764ba2' },
        { name: 'JavaScript', level: 90, color: '#667eea' }
    ];
    
    skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.style.cssText = 'background: #f8fafc; padding: 20px; border-radius: 12px; border-left: 4px solid ' + skill.color + ';';
        
        const skillHeader = document.createElement('div');
        skillHeader.style.cssText = 'display: flex; justify-content: space-between; margin-bottom: 12px;';
        
        const skillName = document.createElement('span');
        skillName.textContent = skill.name;
        skillName.style.cssText = 'color: #334155; font-weight: 600; font-size: 16px;';
        
        const skillPercent = document.createElement('span');
        skillPercent.textContent = skill.level + '%';
        skillPercent.style.cssText = 'color: ' + skill.color + '; font-weight: 700;';
        
        skillHeader.appendChild(skillName);
        skillHeader.appendChild(skillPercent);
        
        const progressBar = document.createElement('div');
        progressBar.style.cssText = 'width: 100%; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden;';
        
        const progress = document.createElement('div');
        progress.style.cssText = 'width: ' + skill.level + '%; height: 100%; background: linear-gradient(90deg, ' + skill.color + ', ' + skill.color + 'dd); border-radius: 4px;';
        
        progressBar.appendChild(progress);
        
        skillCard.appendChild(skillHeader);
        skillCard.appendChild(progressBar);
        skillsGrid.appendChild(skillCard);
    });
    
    skillsCard.appendChild(skillsTitle);
    skillsCard.appendChild(skillsGrid);
    
    rightColumn.appendChild(bioCard);
    rightColumn.appendChild(skillsCard);
    
    mainContent.appendChild(leftColumn);
    mainContent.appendChild(rightColumn);
    
    page.appendChild(header);
    page.appendChild(mainContent);
    
    main.appendChild(page);
}

// ============================================
// INITIALIZE APPLICATION
// ============================================
showHome();