// CareerX - Intelligent Placement AI Chat Assistant (chat.js)
// Responsive placement advisor designed for both Laptop and Mobile viewports via CSS Media Queries

(function () {
    'use strict';

    const CHAT_STORAGE_KEY = 'careerx_chat_messages_v1';
    let isTyping = false;

    // Knowledge base for intelligent campus placement guidance
    const KNOWLEDGE_BASE = [
        {
            keywords: ['readiness', 'score', 'percentage', 'improve score', 'benchmark', 'calculation'],
            reply: `📊 **Placement Readiness Score Formula:**
• **Aptitude Accuracy (45%)**: Practice timed mock tests in the **Aptitude Trainer**.
• **Technical Assessments (35%)**: Complete written answers in the **Write Interview Simulator**.
• **Verified Skills (20%)**: Add and verify competencies in the **Skill Tracker**.

💡 *Tip:* Consistently scoring >85% in Aptitude and mastering 15+ interview questions will push your readiness above 90%!`,
            link: 'dashboard.html'
        },
        {
            keywords: ['drive', 'drives', 'company', 'companies', 'placement drive', 'hiring', 'ctc', 'package', 'jobs'],
            reply: function () {
                if (window.CareerXStore && typeof window.CareerXStore.getDrives === 'function') {
                    const drives = window.CareerXStore.getDrives();
                    if (drives && drives.length > 0) {
                        const list = drives.slice(0, 4).map(d => `• **${d.company}** – ${d.role} (${d.package_lpa || d.package} LPA) | Min CGPA: ${d.min_cgpa || '7.0'}`).join('\n');
                        return `🏢 **Active Campus Recruitment Drives:**\n${list}\n\n👉 You can submit a 1-click application in the **Job Tracker**!`;
                    }
                }
                return `🏢 **Campus Recruitment Drives:**\n• **Google**: Software Engineer (32.0 LPA)\n• **Microsoft**: Cloud Solutions Engineer (28.5 LPA)\n• **Amazon**: SDE-1 (26.0 LPA)\n• **TCS Digital**: Systems Engineer (7.5 LPA)\n\n👉 Visit the **Job Tracker** page to apply with 1 click!`;
            },
            link: 'applications.html'
        },
        {
            keywords: ['resume', 'ats', 'cv', 'xyz', 'bullet', 'formatting'],
            reply: `📝 **ATS Resume Best Practices for Campus Placements:**
1. **Use Google's X-Y-Z Formula**:
   *"Accomplished [X], as measured by [Y], by doing [Z]."*
   *Example: "Optimized SQL query latency by 35% through B-Tree indexing and Redis caching."*
2. **Include High-Yield Role Keywords**: Mention frameworks, databases, and architectural concepts.
3. **Clean Single-Column Format**: Avoid graphics or tables that disrupt ATS parsers.

👉 Build or test your resume in our **Resume Studio** & **ATS Scanner**!`,
            link: 'resume_builder.html'
        },
        {
            keywords: ['aptitude', 'quant', 'logical', 'verbal', 'math', 'exam', 'tcs', 'nqt'],
            reply: `⚡ **Aptitude Test Strategy (TCS NQT, Cognizant, Wipro, Accenture):**
• **Speed Math**: Memorize squares (1-30), cubes (1-20), and percentage-fraction tables (1/6 = 16.66%, 1/8 = 12.5%).
• **Time & Work**: Use the LCM method for combined work problems instead of fractions.
• **Logical Reasoning**: Solve Blood Relations using family trees and Syllogisms using Venn Diagrams.
• **Time Management**: Skip questions that take >90 seconds on first pass.

👉 Practice with live countdown timers in the **Aptitude Trainer**!`,
            link: 'aptitude.html'
        },
        {
            keywords: ['python', 'generator', 'decorator', 'gil', 'lambda', 'oop'],
            reply: `🐍 **Top Python Technical Interview Questions:**
1. **Generators vs Iterators**: Generators use \`yield\` and produce values lazily without holding entire sequences in memory.
2. **Python GIL (Global Interpreter Lock)**: A mutex that allows only one native thread to execute Python bytecode at a time.
3. **Decorators**: Higher-order functions that modify the behavior of functions without modifying source code.

👉 Practice typing full engineering answers in the **Write Interview Simulator**!`,
            link: 'mock_interview.html'
        },
        {
            keywords: ['dsa', 'data structure', 'algorithm', 'binary search', 'tree', 'graph', 'dynamic programming', 'dp'],
            reply: `💡 **DSA Core Patterns for Product Companies:**
• **Two Pointers & Sliding Window**: For contiguous subarray, pair sum, and string problems.
• **Fast & Slow Pointer (Floyd's)**: Detecting cycles in linked lists.
• **BFS / DFS**: Graph traversals, shortest path in unweighted graphs.
• **Dynamic Programming**: Identify optimal substructure + overlapping subproblems (Memoization & Tabulation).

👉 Review benchmark answers in the **Tech Question Bank**!`,
            link: 'interview.html'
        },
        {
            keywords: ['sql', 'database', 'dbms', 'acid', 'indexing', 'join'],
            reply: `🗄️ **SQL & Database Essentials:**
• **ACID Properties**: Atomicity, Consistency, Isolation, Durability.
• **Indexing**: B-Tree indices provide O(log N) lookup time for selective queries.
• **JOIN Types**: INNER (matching rows), LEFT (all left + matched right), FULL OUTER (all rows from both).
• **Window Functions**: \`ROW_NUMBER()\`, \`RANK()\`, and \`DENSE_RANK()\` over partitions.

👉 Explore curated SQL questions in the **Question Bank**!`,
            link: 'interview.html'
        },
        {
            keywords: ['system design', 'scalability', 'cache', 'microservice', 'load balancer', 'sharding'],
            reply: `🌐 **System Design Key Concepts for Engineering Interviews:**
• **Load Balancing**: Distributing client traffic using Round Robin, Least Connections, or IP Hash.
• **Caching**: Redis / Memcached with eviction strategies (LRU, LFU, FIFO).
• **Database Sharding**: Horizontal partitioning of databases by shard key.
• **Message Queues**: RabbitMQ / Kafka for asynchronous decoupled message processing.`,
            link: 'interview.html'
        },
        {
            keywords: ['login', 'account', 'password', 'demo', 'credential', 'sign in', 'user'],
            reply: `🔑 **Demo Accounts & Passwords:**
• **Student Profile:** \`student\` / \`student123\` (Rahul Sharma – NIT Trichy)
• **IIT Madras Profile:** \`priya\` / \`priya123\` (Priya Patel – SDE Track)
• **BITS Pilani Profile:** \`ananya\` / \`ananya123\` (Ananya Iyer – Full Stack)
• **TPO Admin Officer:** \`admin\` / \`admin123\` (Dr. K. Ramanathan)

👉 Head over to **Login** to test with zero backend setup!`,
            link: 'login.html'
        },
        {
            keywords: ['hello', 'hi', 'hey', 'start', 'help', 'who are you'],
            reply: `👋 Hello! I am **CareerX Placement AI**, your 24/7 personal campus placement coach.

I can help you with:
• ⚡ **Aptitude Shortcuts & Test Prep**
• 📝 **ATS Resume Optimization & Keywords**
• 💻 **Technical Interview Answers (Python, DSA, SQL, System Design)**
• 🏢 **Active Campus Recruitment Drives & Eligibility**
• 📊 **Placement Readiness Score Improvement**

Feel free to ask a question or tap a quick prompt below!`
        }
    ];

    // Initialize UI on DOM Ready
    function initChat() {
        // Prevent duplicate rendering
        if (document.getElementById('careerxChatWidget')) return;

        createChatElements();
        attachChatEvents();
        loadChatHistory();
    }

    function createChatElements() {
        const widgetContainer = document.createElement('div');
        widgetContainer.id = 'careerxChatWidget';

        const student = (window.CareerXStore && window.CareerXStore.getUser()) || { full_name: 'Candidate' };
        const studentName = student.full_name || 'Candidate';

        widgetContainer.innerHTML = `
            <!-- Floating Launcher Trigger Button -->
            <button id="careerxChatTrigger" class="careerx-chat-trigger" aria-label="Open Placement AI Chat" title="Open Placement AI Chat Assistant">
                <i class="fa-solid fa-comments"></i>
                <span class="chat-trigger-text">Placement AI</span>
                <span class="chat-badge-live">AI</span>
            </button>

            <!-- Responsive Floating / Fullscreen Chat Window -->
            <div id="careerxChatWindow" class="careerx-chat-window" role="dialog" aria-modal="true" aria-labelledby="chatBotHeading">
                <!-- Chat Window Header -->
                <div class="chat-window-header">
                    <div class="chat-header-info">
                        <div class="chat-bot-avatar">
                            <i class="fa-solid fa-robot"></i>
                        </div>
                        <div>
                            <h3 id="chatBotHeading" class="chat-header-title">CareerX Placement AI</h3>
                            <div class="chat-header-sub">
                                <span class="pulse-dot" style="width: 6px; height: 6px; border-radius: 50%; background: #10B981; display: inline-block;"></span>
                                <span>Active • Guiding ${escapeHtml(studentName)}</span>
                            </div>
                        </div>
                    </div>
                    <div class="chat-header-actions">
                        <button type="button" id="chatClearHistoryBtn" class="chat-action-btn" title="Clear Chat History" aria-label="Clear Chat History">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                        <button type="button" id="chatCloseBtn" class="chat-action-btn" title="Close Chat" aria-label="Close Chat">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                <!-- Messages Stream -->
                <div id="chatMessages" class="chat-messages-container">
                    <!-- Populated dynamically -->
                </div>

                <!-- Quick Suggestion Prompt Chips -->
                <div class="chat-quick-suggestions">
                    <button type="button" class="chat-chip" data-query="How do I improve my placement readiness score?">
                        <i class="fa-solid fa-bolt"></i> Improve Score
                    </button>
                    <button type="button" class="chat-chip" data-query="Show active campus recruitment drives">
                        <i class="fa-solid fa-briefcase"></i> Campus Drives
                    </button>
                    <button type="button" class="chat-chip" data-query="ATS resume tips and keywords">
                        <i class="fa-solid fa-file-lines"></i> Resume Tips
                    </button>
                    <button type="button" class="chat-chip" data-query="Aptitude test preparation strategies">
                        <i class="fa-solid fa-stopwatch"></i> Aptitude Prep
                    </button>
                    <button type="button" class="chat-chip" data-query="Python interview question">
                        <i class="fa-brands fa-python"></i> Python Qs
                    </button>
                    <button type="button" class="chat-chip" data-query="DSA core interview patterns">
                        <i class="fa-solid fa-code"></i> DSA Patterns
                    </button>
                </div>

                <!-- Chat Input Form -->
                <form id="chatForm" class="chat-input-bar">
                    <input type="text" id="chatInput" class="chat-input-field" placeholder="Ask about placements, interviews, aptitude..." autocomplete="off" maxlength="400" aria-label="Chat input field">
                    <button type="submit" id="chatSendBtn" class="chat-send-btn" aria-label="Send message">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </form>
            </div>
        `;

        document.body.appendChild(widgetContainer);
    }

    function attachChatEvents() {
        const trigger = document.getElementById('careerxChatTrigger');
        const windowEl = document.getElementById('careerxChatWindow');
        const closeBtn = document.getElementById('chatCloseBtn');
        const clearBtn = document.getElementById('chatClearHistoryBtn');
        const form = document.getElementById('chatForm');
        const input = document.getElementById('chatInput');

        function toggleChat() {
            const isOpen = windowEl.classList.contains('open');
            if (isOpen) {
                closeChat();
            } else {
                openChat();
            }
        }

        function openChat() {
            windowEl.classList.add('open');
            trigger.style.transform = 'scale(0.9)';
            trigger.setAttribute('aria-expanded', 'true');
            setTimeout(() => {
                input.focus();
                scrollChatToBottom();
            }, 150);
        }

        function closeChat() {
            windowEl.classList.remove('open');
            trigger.style.transform = '';
            trigger.setAttribute('aria-expanded', 'false');
        }

        if (trigger) trigger.addEventListener('click', toggleChat);
        if (closeBtn) closeBtn.addEventListener('click', closeChat);

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                sessionStorage.removeItem(CHAT_STORAGE_KEY);
                const container = document.getElementById('chatMessages');
                if (container) container.innerHTML = '';
                sendWelcomeMessage();
            });
        }

        // Handle Escape Key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && windowEl && windowEl.classList.contains('open')) {
                closeChat();
            }
        });

        // Quick Suggestion Chips
        document.querySelectorAll('.chat-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const query = chip.getAttribute('data-query');
                if (query) {
                    handleUserSubmit(query);
                }
            });
        });

        // Form Submit
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const text = (input.value || '').trim();
                if (text) {
                    input.value = '';
                    handleUserSubmit(text);
                }
            });
        }
    }

    function handleUserSubmit(userText) {
        if (isTyping) return;

        appendMessage('user', userText);
        saveMessageToHistory('user', userText);

        isTyping = true;
        showTypingIndicator();

        // Simulate fast, natural AI thought latency
        setTimeout(() => {
            removeTypingIndicator();
            const botReply = generateAIResponse(userText);
            appendMessage('bot', botReply.text, botReply.link);
            saveMessageToHistory('bot', botReply.text, botReply.link);
            isTyping = false;
        }, 450);
    }

    function generateAIResponse(query) {
        const clean = query.toLowerCase();

        // Match against knowledge base
        for (const item of KNOWLEDGE_BASE) {
            const hasMatch = item.keywords.some(kw => clean.includes(kw));
            if (hasMatch) {
                const text = typeof item.reply === 'function' ? item.reply() : item.reply;
                return { text, link: item.link };
            }
        }

        // Fallback intelligent placement response
        const fallbackText = `💡 That's an important topic for engineering campus placements! 

Here are top recommendations to stay ahead:
1. **Regular Aptitude Practice**: Consistent 20-minute daily tests improve speed and accuracy.
2. **Technical Articulation**: Practice writing and vocalizing clean explanations for your code solutions.
3. **ATS Resume Optimization**: Ensure your projects highlight measurable outcomes using Google's X-Y-Z formula.

👉 Ask me about **"Aptitude shortcuts"**, **"Campus drives"**, **"Python questions"**, or **"Resume tips"**!`;

        return { text: fallbackText };
    }

    function appendMessage(sender, text, link) {
        const container = document.getElementById('chatMessages');
        if (!container) return;

        const msgEl = document.createElement('div');
        msgEl.className = `chat-msg ${sender}`;

        let formattedText = formatMarkdown(text);
        let linkHTML = '';
        if (link) {
            linkHTML = `<div style="margin-top: 0.65rem;"><a href="${link}" class="btn btn-outline btn-sm" style="font-size: 0.76rem; padding: 0.3rem 0.65rem; border-radius: 99px; display: inline-flex; align-items: center; gap: 5px;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open Section</a></div>`;
        }

        msgEl.innerHTML = `
            <div class="chat-bubble">
                ${formattedText}
                ${linkHTML}
            </div>
        `;

        container.appendChild(msgEl);
        scrollChatToBottom();
    }

    function showTypingIndicator() {
        const container = document.getElementById('chatMessages');
        if (!container) return;

        const typingEl = document.createElement('div');
        typingEl.id = 'chatTypingIndicator';
        typingEl.className = 'chat-msg bot';
        typingEl.innerHTML = `
            <div class="chat-bubble">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        container.appendChild(typingEl);
        scrollChatToBottom();
    }

    function removeTypingIndicator() {
        const el = document.getElementById('chatTypingIndicator');
        if (el) el.remove();
    }

    function scrollChatToBottom() {
        const container = document.getElementById('chatMessages');
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }

    function formatMarkdown(str) {
        if (!str) return '';
        let escaped = escapeHtml(str);
        // Bold
        escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Italics
        escaped = escaped.replace(/\*(.*?)\*/g, '<em>$1</em>');
        // Inline code
        escaped = escaped.replace(/`(.*?)`/g, '<code>$1</code>');
        // Bullet lists
        escaped = escaped.replace(/• (.*?)(?=(\n|$))/g, '<li style="margin-left: 1.25rem; list-style-type: disc;">$1</li>');
        // Linebreaks
        escaped = escaped.replace(/\n/g, '<br>');
        return escaped;
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    function saveMessageToHistory(sender, text, link) {
        try {
            const raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
            const history = raw ? JSON.parse(raw) : [];
            history.push({ sender, text, link, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
            // Keep last 30 messages
            if (history.length > 30) history.shift();
            sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history));
        } catch (e) {
            // Ignore quota errors
        }
    }

    function loadChatHistory() {
        const container = document.getElementById('chatMessages');
        if (!container) return;

        try {
            const raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
            if (raw) {
                const history = JSON.parse(raw);
                if (Array.isArray(history) && history.length > 0) {
                    history.forEach(item => appendMessage(item.sender, item.text, item.link));
                    return;
                }
            }
        } catch (e) {}

        sendWelcomeMessage();
    }

    function sendWelcomeMessage() {
        const student = (window.CareerXStore && window.CareerXStore.getUser()) || { full_name: 'Candidate' };
        const name = student.full_name || 'Candidate';
        const welcomeText = `👋 Hi **${name}**! Welcome to **CareerX Placement AI Assistant**.

I am configured for both **Laptop & Mobile** with live placement intelligence. Ask me anything about:
• ⚡ **Aptitude test formulas & tricks**
• 📝 **ATS Resume bullet points (Google X-Y-Z)**
• 💼 **Campus recruitment drives & eligibility**
• 💻 **Technical interview questions & answers**

Tap a suggested button or ask anything below!`;
        appendMessage('bot', welcomeText);
    }

    // Expose Global Helper
    window.CareerXChat = {
        init: initChat,
        open: function () {
            const win = document.getElementById('careerxChatWindow');
            if (win) win.classList.add('open');
        },
        close: function () {
            const win = document.getElementById('careerxChatWindow');
            if (win) win.classList.remove('open');
        }
    };

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChat);
    } else {
        initChat();
    }
})();
