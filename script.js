document.addEventListener('DOMContentLoaded', () => {
  // Glowy cursor tracking
  const customCursor = document.querySelector('.custom-cursor');
  const cursorGlow = document.querySelector('.cursor-glow');
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    customCursor.style.left = `${mouseX}px`;
    customCursor.style.top = `${mouseY}px`;
    cursorGlow.style.left = `${mouseX}px`;
    cursorGlow.style.top = `${mouseY}px`;
  });

  // Change cursor appearance on hover over interactive elements
  document.addEventListener('mouseover', (e) => {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.classList.contains('card-button')) {
      customCursor.style.transform = 'translate(-50%, -50%) scale(1.4)';
      customCursor.style.borderWidth = '2px';
      customCursor.style.boxShadow = '0 0 20px rgba(185, 161, 255, 0.8), inset 0 0 12px rgba(185, 161, 255, 0.4)';
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.classList.contains('card-button')) {
      customCursor.style.transform = 'translate(-50%, -50%)';
      customCursor.style.borderWidth = '1.5px';
      customCursor.style.boxShadow = '0 0 12px rgba(185, 161, 255, 0.6), inset 0 0 8px rgba(185, 161, 255, 0.3)';
    }
  });

  const buttons = document.querySelectorAll('.card-button');
  buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const href = button.getAttribute('href');
      if (href === '#' || !href) {
        event.preventDefault();
        button.textContent = 'Link Coming Soon';
      }
    });
  });

  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      const emailInput = contactForm.querySelector('input[name="email"]');
      const messageInput = contactForm.querySelector('textarea[name="message"]');
      const email = emailInput?.value.trim();
      const message = messageInput?.value.trim();

      if (!email || !message) {
        return;
      }

      event.preventDefault();

      const subject = encodeURIComponent("New message from Luna's World");
      const bodyLines = [
        `From: ${email}`,
        '',
        `Message:\n${message}`,
      ];
      const body = encodeURIComponent(bodyLines.join('\n'));

      window.location.href = `mailto:daffini1908@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  const chatToggle = document.querySelector('.ai-chat-toggle');
  const chatPanel = document.querySelector('.ai-chat-panel');
  const chatClose = document.querySelector('.ai-chat-close');
  const chatForm = document.querySelector('#aiChatForm');
  const chatInput = document.querySelector('#aiChatInput');
  const chatMessages = document.querySelector('#aiChatMessages');

  const pageInfo = {
    books: [
      {
        title: 'The Hidden Bloddline',
        genre: 'Fantasy',
        status: 'Ongoing',
        platform: 'Wattpad',
        link: 'https://www.wattpad.com/story/411413955-the-hidden-bloodline',
      },
    ],
    poetry: [
      {
        title: 'Whispers of Earth',
        genre: 'Dream Poetry',
        link: 'https://www.bribooks.com/bookstore/whispers-of-earth-by-luna',
      },
      {
        title: 'She Became In Silence',
        genre: 'Cosmic Poetry',
        link: 'https://www.bribooks.com/bookstore/she-became-in-silence-by-luna',
      },
    ],
    projects: [
      { title: 'Library of Stars' },
      { title: 'Moonlit Journals' },
    ],
    contact: {
      email: 'daffini1908@gmail.com',
    },
  };

  const addMessage = (text, role) => {
    const message = document.createElement('div');
    message.className = `ai-message ai-${role}`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const replyToUser = (text) => {
    const lowerText = text.toLowerCase();
    let reply = '';

    const navKeywords = /\b(book|story|novel|wattpad|poetry|project|projects|contact|platform|featured|collections|reading)\b/;
    const helpKeywords = /\b(help|guide|navigate|where|find|how do i|how can i|show me)\b/;

    if (/\b(hello|hi|hey|greetings|welcome|good (morning|afternoon|evening))\b/i.test(lowerText)) {
      reply = "Hello, I'm Astra, Luna's AI assistant. Welcome to Luna's World. How may I assist you today?";
    } else if (/\b(book|story|novel|wattpad|hidden bloodline)\b/i.test(lowerText)) {
      reply = `Luna's main featured story is ${pageInfo.books[0].title}. It is a fantasy Wattpad tale about hidden bloodlines and moonlit secrets, and you can read it on Wattpad here: ${pageInfo.books[0].link}`;
    } else if (/\b(poem|poetry|collection|whispers of earth|she became in silence|bribooks)\b/i.test(lowerText)) {
      reply = `Luna has two poetry collections on the website: ${pageInfo.poetry[0].title} and ${pageInfo.poetry[1].title}. Both are available through Bribooks.`;
    } else if (/\b(project|projects|creation|creations|library of stars|moonlit journals)\b/i.test(lowerText)) {
      reply = `You can explore Luna's creative work in the Projects section. The current projects listed are ${pageInfo.projects.map((project) => project.title).join(' and ')}.`;
    } else if (/\b(contact|email|reach|message|inquiry|inquiries)\b/i.test(lowerText)) {
      reply = `You can contact Luna via email at ${pageInfo.contact.email}. The Contact section has a message form you can use as well.`;
    } else if (/\b(about luna|who are you|who is luna|author)\b/i.test(lowerText)) {
      reply = `Luna is G Daffini Shiyalin, also known as Luna. She writes poetic fantasy with moonlit imagery, emotional storytelling, and dreamlike verses.`;
    } else if (helpKeywords.test(lowerText) && navKeywords.test(lowerText)) {
      reply = `I can help you navigate the site. Ask me about Books, Poetry collections, Projects, Contact details, or the Featured Wattpad work.`;
    } else if (/\b(recommend|suggest|idea|prompt|creative|writing)\b/i.test(lowerText)) {
      reply = 'I can suggest story ideas, poem prompts, or creative writing exercises. What kind of mood are you looking for?';
    } else if (/\b(what is|explain|define|why|how|who|where|when)\b/i.test(lowerText)) {
      if (/\b(poem|poetry|verse|sonnet|haiku|free verse)\b/i.test(lowerText)) {
        reply = 'A poem uses language, rhythm, and imagery to express emotion or ideas. It can be short or long, structured or free, depending on the style.';
      } else if (/\b(writing|story|character|plot|theme)\b/i.test(lowerText)) {
        reply = 'Strong writing often begins with a clear feeling, a vivid image, and a character with something to want. Let the scene reveal the emotion through details.';
      } else if (/\b(black hole|gravity|planet|star|galaxy)\b/i.test(lowerText)) {
        reply = 'A black hole is a region of space where gravity is so strong that not even light can escape. It forms when a massive star collapses.';
      } else {
        reply = `I don't currently have that information, but I'd be happy to help with something else.`;
      }
    } else {
      reply = `I don't currently have that information, but I'd be happy to help with something else.`;
    }

    setTimeout(() => addMessage(reply, 'bot'), 650);
  };

  chatToggle.addEventListener('click', () => {
    chatPanel.classList.toggle('open');
    chatInput.focus();
  });

  chatClose.addEventListener('click', () => {
    chatPanel.classList.remove('open');
  });

  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = chatInput.value.trim();
    if (!value) return;
    addMessage(value, 'user');
    chatInput.value = '';
    replyToUser(value);
  });
});