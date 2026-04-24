/* ============================================================
   AI CHATBOT FUNCTIONALITY
   ============================================================ */

// ── AI Chatbot ─────────────────────────────────────────────
(function() {
  const widget = document.getElementById('chatbotWidget');
  const toggle = document.getElementById('chatbotToggle');
  const window = document.getElementById('chatbotWindow');
  const close = document.getElementById('chatbotClose');
  const messages = document.getElementById('chatbotMessages');
  const input = document.getElementById('chatbotInput');
  const send = document.getElementById('chatbotSend');

  if (!widget) return;

  // Toggle chat window
  toggle.addEventListener('click', () => {
    window.classList.toggle('open');
    if (window.classList.contains('open')) {
      input.focus();
    }
  });

  close.addEventListener('click', () => {
    window.classList.remove('open');
  });

  // Keyword-based responses
  const keywordResponses = {
    // Pricing keywords
    'cost': 'Our services start from N$8,500/month for comprehensive digital management. Custom packages are available based on your specific needs. Would you like to schedule a consultation?',
    'price': 'Our services start from N$8,500/month for comprehensive digital management. Custom packages are available based on your specific needs. Would you like to schedule a consultation?',
    'pricing': 'Our services start from N$8,500/month for comprehensive digital management. Custom packages are available based on your specific needs. Would you like to schedule a consultation?',
    'afford': 'We offer flexible pricing starting at N$8,500/month. Investment varies based on scope - let\'s discuss your specific needs!',
    'budget': 'Our packages start at N$8,500/month. We can customize based on your budget and goals.',
    'n$': 'Our services start from N$8,500/month. We have various tiers to suit different business sizes and needs.',
    
    // Service keywords
    'video': 'We produce cinematic brand videos, product shoots, and social video content. Our video packages include concept development, shooting, editing, and optimization. Starting from N$12,000 for brand videos.',
    'brand video': 'Brand videos start at N$12,000 and include concept development, professional filming, editing, and distribution strategy. We\'ve generated 10M+ views for Namibian brands.',
    'social media': 'Our social media management includes strategy, content creation, community management, and analytics. Clients typically see 3× engagement growth in 90 days.',
    'digital': 'Digital management covers social media, website updates, content strategy, and performance analytics. We handle everything so you can focus on business.',
    'podcast': 'We offer full-service podcast production from concept to distribution. Our clients typically reach 1,000 listeners within 60 days of launch.',
    'content': 'Content creation includes video, photography, graphic design, and motion content. We create visuals that stop the scroll and drive engagement.',
    'photography': 'Professional photography services include product shoots, brand photography, and event coverage. All content is optimized for your digital channels.',
    
    // Industry keywords
    'restaurant': 'We specialize in restaurant marketing including food photography, social media management, and promotional campaigns. Perfect for showcasing your culinary offerings!',
    'retail': 'We help retail brands with product photography, e-commerce content, and social media campaigns that drive foot traffic and online sales.',
    'startup': 'Startups love our growth-focused approach. We help you build brand visibility quickly with consistent content and digital presence.',
    'business': 'We work with established businesses to elevate their digital presence and create content that matches their quality.',
    
    // Process keywords
    'start': 'Getting started is easy! We begin with a discovery call to understand your goals, then create a customized strategy. Most clients launch within 2-3 weeks.',
    'begin': 'Ready to grow? Let\'s schedule a 30-minute discovery call to discuss your brand goals and how we can help achieve them.',
    'process': 'Our process: 1) Discovery call 2) Strategy development 3) Content creation 4) Launch & optimization 5) Monthly reporting. Simple and effective.',
    'how': 'How we help: We create compelling content, manage your digital presence, and provide strategic guidance to grow your brand online.',
    
    // Results keywords
    'results': 'We\'ve generated 10M+ views, grown 100K+ followers, and helped 100+ brands. Our clients typically see 3× engagement growth in 90 days.',
    'success': 'Success stories include WR Planthire (now industry leader), Nifa Academy (massive follower growth), and many more. Check our portfolio!',
    'portfolio': 'Our portfolio showcases transformations like WR Planthire - from zero social presence to most-followed plant hire brand in Southern Africa.',
    
    // Contact keywords
    'contact': 'You can reach us through the contact form or call us directly. We typically respond within 24 hours. Ready to start your project?',
    'talk': 'Let\'s talk! Schedule a discovery call through our contact page. We\'ll discuss your goals and how we can help achieve them.',
    'meeting': 'We\'d love to schedule a meeting! Use our contact form to book a discovery call. We\'ll discuss your brand goals and strategy.',
    
    // Urgency keywords
    'capacity': 'We currently have capacity for 3 clients this quarter. This ensures dedicated attention and quality delivery for each partner.',
    'available': 'We have limited availability - currently accepting 3 new clients this quarter. Book your discovery call to secure your spot!',
    'quarter': 'This quarter we\'re focusing on 3 key partnerships to ensure maximum impact and results. Ready to be one of them?',
    
    // Location keywords
    'namibia': 'Proudly Namibian! Based in Windhoek but serving clients across Namibia and beyond. We understand the local market and global standards.',
    'windhoek': 'Based in Windhoek, Namibia! We work with local brands and businesses across the country. Let\'s meet for coffee!',
    'location': 'We\'re based in Windhoek, Namibia but work with clients across the country and region. Both in-person and remote collaboration available.',
    
    // Default response
    'default': 'I\'d be happy to help! You can ask me about our services (digital management, content creation, podcasting), pricing, or how we\'ve helped brands like yours. What specific aspect interests you?'
  };

  function getResponse(input) {
    const text = input.toLowerCase();
    
    // Check for keyword matches
    for (const [keyword, response] of Object.entries(keywordResponses)) {
      if (keyword !== 'default' && text.includes(keyword)) {
        return response;
      }
    }
    
    // Check for compound patterns
    if (text.includes('how much') || text.includes('what is the price')) {
      return keywordResponses['cost'];
    }
    if (text.includes('what services') || text.includes('what do you offer')) {
      return 'We offer three core services: Digital Management (social media & websites), Content Creation (video, photo & design), and Podcasting (full production). Each service can be standalone or combined for maximum impact.';
    }
    if (text.includes('work with') || text.includes('do you serve')) {
      return 'We work with established businesses, scaling startups, thought leaders, market leaders, pan-African brands, and new category creators. If you\'re serious about growth, we should talk!';
    }
    
    return keywordResponses['default'];
  }

  function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    messages.appendChild(messageDiv);
    
    // Scroll to bottom
    messages.scrollTop = messages.scrollHeight;
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    
    // Add user message
    addMessage(text, true);
    input.value = '';
    
    // Simulate bot thinking
    setTimeout(() => {
      const response = getResponse(text);
      addMessage(response);
    }, 800);
  }

  send.addEventListener('click', sendMessage);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
})();
