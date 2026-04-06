"""Seed data matching the frontend mock.js — used by POST /api/seed."""

PROFILE = {
    "id": 1,
    "name": "Gen Bosrydhek",
    "title": "Vibe Coder",
    "subtitle": "Entry-level vibe coder, aspiring entrepreneur & founder",
    "location": "Cornwall, UK",
    "about": (
        "I build AI-native web apps and websites using generative AI tools. "
        "Based in Cornwall, navigating the world with profound hearing loss "
        "\u2014 and a determination to ship products that matter.\n\n"
        "I haven\u2019t delved into mobile or desktop apps yet. My focus is the web: "
        "AI-powered interfaces, generative workflows, and tools that feel like magic.\n\n"
        "I work remotely and I\u2019m available for MVP builds and web design for "
        "founders, entrepreneurs, startups, and small businesses."
    ),
    "avatar": None,
}

TOOLS = [
    {"name": "Claude Code", "category": "AI", "sort_order": 1},
    {"name": "Google Antigravity", "category": "AI", "sort_order": 2},
    {"name": "Google AI Studio", "category": "AI", "sort_order": 3},
    {"name": "Lovable", "category": "Builder", "sort_order": 4},
    {"name": "Replit", "category": "Builder", "sort_order": 5},
    {"name": "Adobe Creative Cloud", "category": "Design", "sort_order": 6},
    {"name": "GitHub", "category": "Dev", "sort_order": 7},
    {"name": "Vercel", "category": "Deploy", "sort_order": 8},
    {"name": "Netlify", "category": "Deploy", "sort_order": 9},
    {"name": "Supabase", "category": "Backend", "sort_order": 10},
    {"name": "Neon", "category": "Backend", "sort_order": 11},
]

SERVICES = [
    {
        "title": "MVP Development",
        "description": "Go from idea to working product fast. I build AI-native MVPs using no-code and low-code tools so you can validate, test, and ship without burning through your runway.",
        "icon": "rocket",
        "tags": ["Lovable", "Replit", "Supabase", "Vercel"],
        "available": True,
        "sort_order": 1,
    },
    {
        "title": "Web Design & Build",
        "description": "Modern, responsive websites that look sharp and load fast. Landing pages, portfolios, marketing sites \u2014 designed and deployed in days, not months.",
        "icon": "paintbrush",
        "tags": ["Responsive", "Tailwind", "Netlify", "SEO"],
        "available": True,
        "sort_order": 2,
    },
    {
        "title": "AI Integration",
        "description": "Add generative AI features to your existing product. Chat interfaces, content generation, smart search, workflow automation \u2014 whatever your users need.",
        "icon": "sparkles",
        "tags": ["Claude", "GPT", "AI Agents", "Automation"],
        "available": True,
        "sort_order": 3,
    },
    {
        "title": "Prototyping & Proof of Concept",
        "description": "Not sure if your idea works? I\u2019ll build a working prototype to test the concept before you commit to a full build. Quick, lean, and honest.",
        "icon": "file-code",
        "tags": ["Rapid Prototyping", "User Testing", "Iteration"],
        "available": True,
        "sort_order": 4,
    },
]

CURRENT_WORK = [
    {
        "project": "PostHuman Music",
        "type": "Venture Studio Brand",
        "status": "In Progress",
        "description": "One of the starting brands from my venture studio. I\u2019m building the superagentic workflows to automate PostHuman\u2019s music livestreams, and working on the AI models that generate the music.",
        "stage": "Early stage \u2014 not public-facing, not launched yet.",
        "tags": ["Generative AI", "Music", "Superagentic Workflows", "Livestream Automation", "AI Music Models"],
    },
]

PORTFOLIO_ITEMS = [
    {
        "title": "AI Chat Interface",
        "description": "A conversational AI interface with real-time streaming responses, context-aware memory, and adaptive personality.",
        "tags": ["React", "AI Streaming", "Supabase"],
        "status": "placeholder",
        "link": "#",
        "sort_order": 1,
    },
    {
        "title": "Generative Art Studio",
        "description": "An AI-powered art generation platform for creating, curating, and sharing generative artwork.",
        "tags": ["Generative AI", "Canvas API", "Vercel"],
        "status": "placeholder",
        "link": "#",
        "sort_order": 2,
    },
    {
        "title": "Smart Content Engine",
        "description": "An AI writing assistant that helps content creators draft, edit, and publish with built-in SEO optimisation.",
        "tags": ["AI Writing", "SEO", "Netlify"],
        "status": "placeholder",
        "link": "#",
        "sort_order": 3,
    },
    {
        "title": "Voice-to-Web Prototype",
        "description": "A prototype that converts voice descriptions into functional web interfaces using multimodal AI.",
        "tags": ["Multimodal AI", "Speech", "Lovable"],
        "status": "placeholder",
        "link": "#",
        "sort_order": 4,
    },
]

SUPPORT_TIERS = [
    {"amount": 5, "label": "Buy me a coffee", "description": "Keep the caffeine flowing whilst I ship.", "sort_order": 1},
    {"amount": 15, "label": "Cover a tool", "description": "Help keep the AI subscriptions alive for another month.", "sort_order": 2},
    {"amount": 50, "label": "Bootstrap a build", "description": "Fund a new project from zero to MVP.", "sort_order": 3},
]

IMPORTANT_LINKS = [
    {"label": "My Toolbox", "description": "The tools and services I use daily", "url": "#", "icon": "wrench", "sort_order": 1},
    {"label": "Learning Resources", "description": "Curated resources for aspiring vibe coders", "url": "#", "icon": "book-open", "sort_order": 2},
    {"label": "Venture Studio", "description": "The brands and projects under my studio", "url": "#", "icon": "building", "sort_order": 3},
    {"label": "Uses", "description": "My setup, hardware, and software stack", "url": "#", "icon": "monitor", "sort_order": 4},
]

RECENT_POSTS = [
    {
        "title": "Why Vibe Coding Changes Everything",
        "excerpt": "On building with AI-first tools and why the traditional developer pathway is just one of many options now.",
        "date": "2025-07-10T14:30:00+00:00",
        "read_time": "4 min",
        "link": "#",
        "sort_order": 1,
    },
    {
        "title": "My First Month with Superagentic Workflows",
        "excerpt": "What happens when you let AI agents orchestrate your entire build process. Spoiler: it\u2019s not all smooth sailing.",
        "date": "2025-07-03T09:15:00+00:00",
        "read_time": "6 min",
        "link": "#",
        "sort_order": 2,
    },
    {
        "title": "Building Accessible AI Interfaces",
        "excerpt": "As someone with profound hearing loss, accessibility isn\u2019t optional. Here\u2019s how I approach it in every build.",
        "date": "2025-06-25T16:00:00+00:00",
        "read_time": "5 min",
        "link": "#",
        "sort_order": 3,
    },
]

SOCIAL_LINKS = [
    {"platform": "GitHub", "url": "#", "icon": "github", "sort_order": 1},
    {"platform": "X (Twitter)", "url": "#", "icon": "twitter", "sort_order": 2},
    {"platform": "LinkedIn", "url": "#", "icon": "linkedin", "sort_order": 3},
    {"platform": "Email", "url": "mailto:hello@example.com", "icon": "mail", "sort_order": 4},
]
