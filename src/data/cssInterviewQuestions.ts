export interface CssInterviewQuestion {
  id: string;
  round: number;
  roundTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  expectedKeypoints: string[];
  modelAnswer?: string;
}

export const CSS_INTERVIEW_ROUNDS: Array<{
  round: number;
  title: string;
  shortTitle: string;
  category: 'Technical' | 'HR / Behavioral';
  description: string;
}> = [
  {
    round: 1,
    title: 'Round 1 — HR & Behavioral Questions',
    shortTitle: 'Round 1: HR & Behavioral',
    category: 'HR / Behavioral',
    description: 'Self-introduction, company motivation, strengths, weaknesses, project challenges, and career aspirations.',
  },
  {
    round: 2,
    title: 'Round 2 — CSS Basics, Selectors & Cascade',
    shortTitle: 'Round 2: Basics & Selectors',
    category: 'Technical',
    description: 'Definitions, inclusion methods, element/class/ID/pseudo selectors, specificity formula, cascade, and !important.',
  },
  {
    round: 3,
    title: 'Round 3 — CSS Box Model Questions',
    shortTitle: 'Round 3: Box Model',
    category: 'Technical',
    description: 'Content, padding, border, margin, box-sizing (content-box vs border-box), spacing, and centering.',
  },
  {
    round: 4,
    title: 'Round 4 — CSS Display Questions',
    shortTitle: 'Round 4: Display Property',
    category: 'Technical',
    description: 'Display block vs inline vs inline-block, display: none vs visibility: hidden vs opacity: 0, flex, and grid.',
  },
  {
    round: 5,
    title: 'Round 5 — CSS Positioning & Stacking Context',
    shortTitle: 'Round 5: Positioning & z-index',
    category: 'Technical',
    description: 'Static, relative, absolute, fixed, and sticky positioning, z-index layering, and stacking contexts.',
  },
  {
    round: 6,
    title: 'Round 6 — CSS Flexbox Questions',
    shortTitle: 'Round 6: Flexbox',
    category: 'Technical',
    description: 'Flex containers, flex items, main vs cross axis, justify-content, align-items, flex: 1, and centering.',
  },
  {
    round: 7,
    title: 'Round 7 — CSS Grid Questions',
    shortTitle: 'Round 7: CSS Grid',
    category: 'Technical',
    description: '2D grid layouts, grid-template, fr units, minmax(), auto-fit vs auto-fill, template areas, and Grid vs Flexbox.',
  },
  {
    round: 8,
    title: 'Round 8 — Responsive Design & Media Queries',
    shortTitle: 'Round 8: Responsive & Queries',
    category: 'Technical',
    description: 'Viewport meta tag, media query syntax, mobile-first philosophy, breakpoints, fluid typography, and clamp().',
  },
  {
    round: 9,
    title: 'Round 9 — CSS Units & Typography',
    shortTitle: 'Round 9: Units & Typography',
    category: 'Technical',
    description: 'px vs em vs rem vs vw/vh vs %, font styling, line-height, Google Fonts integration, and web-safe fonts.',
  },
  {
    round: 10,
    title: 'Round 10 — Colors, Backgrounds & Effects',
    shortTitle: 'Round 10: Colors & Effects',
    category: 'Technical',
    description: 'HEX, RGB, RGBA, HSL, background cover vs contain, linear/radial gradients, border-radius, and box-shadow.',
  },
  {
    round: 11,
    title: 'Round 11 — Transitions, Transforms & Animations',
    shortTitle: 'Round 11: Animations & Transforms',
    category: 'Technical',
    description: 'Transitions, timing functions, 2D/3D transforms, @keyframes, infinite animations, and 60fps GPU acceleration.',
  },
  {
    round: 12,
    title: 'Round 12 — Advanced CSS, Variables & Architecture',
    shortTitle: 'Round 12: Architecture & Tools',
    category: 'Technical',
    description: 'CSS custom properties (--var), BEM naming, CSS resets vs normalize, SASS/SCSS, Tailwind CSS, and Critical CSS.',
  },
  {
    round: 13,
    title: 'Round 13 — Practical Project & Troubleshooting',
    shortTitle: 'Round 13: Project Scenarios',
    category: 'Technical',
    description: 'Real-world project walkthrough, debugging layout issues, fixing alignment, mobile testing, and improvements.',
  },
];

const RAW_CSS_QUESTIONS: Array<{
  round: number;
  question: string;
  category?: 'Technical' | 'HR / Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  keypoints: string[];
  modelAnswer?: string;
}> = [
  // ==========================================
  // Round 1: HR & Behavioral Questions (1-12)
  // ==========================================
  {
    round: 1,
    question: 'Tell me about yourself.',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Current degree, academic background, and technical focus',
      'Passion for frontend web development, CSS layouts, and UI engineering',
      'Real responsive projects or applications developed',
      'Career aspiration and alignment with this opportunity',
    ],
    modelAnswer:
      'I am an enthusiastic engineering graduate focused on frontend web development and UI engineering. Over the past few years, I have built clean, responsive web applications using modern CSS, Flexbox, Grid, and JavaScript. I enjoy translating design mockups into pixel-perfect, accessible user interfaces, and I am excited to contribute my skills to your engineering team.',
  },
  {
    round: 1,
    question: 'Why should we hire you?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Strong grasp of core CSS fundamentals, responsive architecture, and cross-browser consistency',
      'High attention to visual detail and UI fidelity',
      'Rapid learner who adapts quickly to project requirements and toolings',
      'Collaborative team mindset and reliable work ethic',
    ],
    modelAnswer:
      'You should hire me because I combine strong core fundamentals in HTML and CSS with genuine passion for clean code and user experience. I build layouts that adapt seamlessly across devices, write maintainable stylesheets following modern best practices, and collaborate smoothly with design and backend teams.',
  },
  {
    round: 1,
    question: 'Why do you want to join our company?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Genuine appreciation for the company products, engineering standards, or culture',
      'Opportunity to build impactful user-facing features at scale',
      'Desire to learn from experienced developers and contribute high-quality frontend code',
    ],
    modelAnswer:
      'I admire your company commitment to delivering polished, intuitive digital products. Joining your team allows me to work on challenging, high-impact user interfaces alongside talented engineers, while continuously raising my standards in responsive web performance and frontend craft.',
  },
  {
    round: 1,
    question: 'What are your strengths?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Deep visual debugging skills using browser developer tools',
      'Structured approach to responsive layouts with Flexbox and CSS Grid',
      'Attention to pixel-perfect alignment and typography hierarchy',
      'Curiosity and eagerness to master new frontend techniques',
    ],
    modelAnswer:
      'My key strengths are my strong eye for detail in UI implementation, solid mastery of modern layout tools like Flexbox and CSS Grid, and systematic debugging skills using Chrome DevTools. I am also a fast, disciplined learner who actively keeps up with evolving web standards.',
  },
  {
    round: 1,
    question: 'What is your weakness?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Honest, non-fatal area for improvement (e.g. over-polishing or backend knowledge)',
      'Actionable steps currently taken to address it',
      'Growth mindset and self-awareness',
    ],
    modelAnswer:
      'Earlier in my journey, I would spend excessive time tweaking micro-animations and pixels beyond project deadlines. To address this, I have adopted structured timeboxing and prioritize functional milestones first before dedicating a bounded window for visual refinements.',
  },
  {
    round: 1,
    question: 'Where do you see yourself in 5 years?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Transitioning into a senior frontend engineer or UI architect',
      'Deep domain expertise in frontend performance, design systems, and web accessibility',
      'Mentoring junior developers and driving UI architectural decisions',
    ],
    modelAnswer:
      'In five years, I see myself as a senior frontend engineer and core contributor to design system architecture. I want to be recognized for building high-performance, accessible, enterprise-grade user interfaces, while actively mentoring incoming developers.',
  },
  {
    round: 1,
    question: 'Why should we select you over other candidates?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Unique blend of solid theoretical fundamentals and hands-on project experience',
      'Commitment to clean code, semantic structure, and maintainable CSS',
      'Proactive problem-solving attitude without needing constant supervision',
    ],
    modelAnswer:
      'Beyond matching the technical requirements for CSS and responsive design, I bring genuine initiative and dedication to code craftsmanship. I do not simply write styles until something looks right; I understand the cascade, box model, and layout engines thoroughly, ensuring the interfaces I build are robust, maintainable, and resilient to content variations.',
  },
  {
    round: 1,
    question: 'Tell me about your project.',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Project overview, purpose, and target users',
      'Frontend tech stack used (HTML5, modern CSS, Flexbox/Grid, JavaScript/React)',
      'Specific features implemented (responsive navigation, card grids, theme switcher)',
      'Outcome and key learnings',
    ],
    modelAnswer:
      'In my recent project, I built a responsive web application featuring a modern dashboard layout. I used semantic HTML5 and vanilla modern CSS with Flexbox for 1D alignments and CSS Grid for 2D card arrangements. I also implemented CSS custom properties for light/dark theme switching and fluid typography using clamp(), ensuring an optimal user experience from 320px mobile screens up to 4K displays.',
  },
  {
    round: 1,
    question: 'What challenges did you face in your project?',
    category: 'HR / Behavioral',
    difficulty: 'Medium',
    keypoints: [
      'Specific layout obstacle encountered (e.g. alignment bugs, overflowing text, or mobile menu transitions)',
      'Investigation and diagnostic methods used',
      'Solution implemented and positive result achieved',
    ],
    modelAnswer:
      'One major challenge was preventing card layout shifts when rendering user-generated content with variable text lengths. Initially, fixed heights caused text overflows on mobile viewports. I resolved this by refactoring the cards to use CSS Grid with minmax() and Flexbox column layouts with flex-grow on content containers, guaranteeing uniform card heights while accommodating dynamic content smoothly.',
  },
  {
    round: 1,
    question: 'What are your career goals?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Short-term: Master production frontend workflows, CI/CD, and large-scale styling architectures',
      'Long-term: Lead design system engineering and deliver industry-leading web performance',
    ],
    modelAnswer:
      'In the short term, my goal is to join a forward-thinking engineering team where I can refine my production development skills and deliver reliable UI code. Long term, I aim to become a frontend lead specializing in web performance, accessibility, and reusable design systems.',
  },
  {
    round: 1,
    question: 'Are you comfortable learning new technologies?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Enthusiastic and proactive attitude toward adopting new tools and frameworks',
      'Examples of recently learned libraries or tools (e.g., Tailwind CSS, container queries, Next.js)',
      'Learning strategy: reading documentation, building sandbox prototypes',
    ],
    modelAnswer:
      'Yes, absolutely. The web ecosystem evolves rapidly, and I enjoy learning new tools. When container queries and modern CSS math functions were introduced, I immediately built experimental codepens to explore them. My approach is to study official specifications and docs, build practical mini-projects, and apply them cleanly to production code.',
  },
  {
    round: 1,
    question: 'Do you have any questions for us?',
    category: 'HR / Behavioral',
    difficulty: 'Easy',
    keypoints: [
      'Inquiring about team engineering practices, design system workflows, or day-to-day challenges',
      'Shows genuine curiosity and engagement with the company',
    ],
    modelAnswer:
      'Yes, thank you! I would love to know more about how your engineering team collaborates with UI/UX designers when translating Figma designs into code, and what design system or styling architecture you currently use in production.',
  },

  // ==========================================
  // Round 2: CSS Basics, Selectors & Cascade (13-39)
  // ==========================================
  {
    round: 2,
    question: 'What is CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Cascading Style Sheets',
      'Style sheet language describing presentation and formatting of markup documents (HTML)',
      'Separates content (HTML) from visual presentation, layout, colors, and typography',
    ],
    modelAnswer:
      'CSS stands for Cascading Style Sheets. It is a stylesheet language used to describe the visual presentation and layout of a document written in HTML. CSS controls colors, fonts, spacing, positioning, responsive breakpoints, and animations, separating document content from visual design.',
  },
  {
    round: 2,
    question: 'What does CSS stand for?',
    difficulty: 'Easy',
    keypoints: [
      'Cascading Style Sheets',
      'Cascading refers to the priority and inheritance hierarchy by which styles are applied',
      'Style sheets refers to document containing presentation rules',
    ],
    modelAnswer:
      'CSS stands for Cascading Style Sheets. The word "Cascading" describes the way rules cascade down from multiple sources with defined precedence and specificity to style HTML elements.',
  },
  {
    round: 2,
    question: 'Why is CSS used?',
    difficulty: 'Easy',
    keypoints: [
      'Separation of concerns (content vs visual layout)',
      'Reusability across multiple web pages via external stylesheets',
      'Enables responsive layouts for diverse screen sizes and devices',
      'Faster page load times through browser caching of stylesheets',
      'Improves site-wide design consistency and accessibility',
    ],
    modelAnswer:
      'CSS is used to separate web content from presentation. It allows developers to maintain consistent design across hundreds of pages from a single stylesheet, build responsive layouts for any screen size, improve maintainability, and reduce page load times through stylesheet caching.',
  },
  {
    round: 2,
    question: 'What are the different ways to apply CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Inline CSS (via style attribute in HTML tags)',
      'Internal / Embedded CSS (within <style> tags in <head>)',
      'External CSS (via <link rel="stylesheet" href="..."> tag pointing to .css file)',
    ],
    modelAnswer:
      'There are three primary ways to apply CSS: 1) Inline CSS using the style attribute on individual elements, 2) Internal CSS using the <style> element in the HTML <head>, and 3) External CSS linking an external .css file via the <link rel="stylesheet"> tag.',
  },
  {
    round: 2,
    question: 'What is inline CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Styles written directly on an element using the style attribute: <h1 style="color: blue;">',
      'Highest specificity among normal CSS selectors',
      'Discouraged in production because it couples markup with styles and cannot be cached or reused',
    ],
    modelAnswer:
      'Inline CSS is applied directly to an individual HTML element using the style attribute (e.g., <p style="color: red;">). While useful for quick debugging or dynamic inline styles in JS, it violates separation of concerns and is hard to maintain across large projects.',
  },
  {
    round: 2,
    question: 'What is internal CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Styles declared inside a <style> tag in the <head> section of an HTML document',
      'Applies to all matching elements on that single page only',
      'Useful for single-page standalone documents or email templates',
    ],
    modelAnswer:
      'Internal CSS is defined inside a <style> tag within the <head> of an HTML document. It applies rules to that specific page only, making it helpful for single-page sites or email templates, though it cannot be shared across multiple HTML files.',
  },
  {
    round: 2,
    question: 'What is external CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Styles written in a separate .css file and imported via <link rel="stylesheet" href="style.css">',
      'Best practice for web development',
      'Enables browser caching, clean separation of concerns, and site-wide reusability',
    ],
    modelAnswer:
      'External CSS involves placing style rules into a standalone .css file and referencing it in HTML via <link rel="stylesheet" href="styles.css">. This is the industry standard approach because it allows complete style reusability across a whole website and leverages browser caching.',
  },
  {
    round: 2,
    question: 'Which CSS method has the highest priority?',
    difficulty: 'Easy',
    keypoints: [
      'Inline CSS has the highest specificity (1, 0, 0, 0) among standard application methods',
      'Internal and external CSS share the same specificity level; if specificity is equal, the last rule in source order wins',
      '!important declaration overrides all standard specificity rules',
    ],
    modelAnswer:
      'Among standard methods without !important, Inline CSS has the highest priority because its specificity value is 1,0,0,0. Between internal and external CSS, priority depends on specificity and source order: if specificity is identical, whichever appears later in the document flow wins.',
  },
  {
    round: 2,
    question: 'What is a CSS selector?',
    difficulty: 'Easy',
    keypoints: [
      'Pattern that matches HTML elements to apply declarations to them',
      'Structure: selector { property: value; }',
      'Tells browser which DOM nodes should be styled',
    ],
    modelAnswer:
      'A CSS selector is a pattern or rule used to target HTML elements on a webpage so that specific styling declarations (property: value pairs) can be applied to them.',
  },
  {
    round: 2,
    question: 'What are different types of CSS selectors?',
    difficulty: 'Easy',
    keypoints: [
      'Universal selector (*)',
      'Element / Type selector (p, div, h1)',
      'Class selector (.classname)',
      'ID selector (#idname)',
      'Attribute selector ([type="text"])',
      'Group selector (h1, h2, p)',
      'Combinators (descendant, child >, adjacent sibling +, general sibling ~)',
      'Pseudo-classes (:hover, :focus) and Pseudo-elements (::before, ::after)',
    ],
    modelAnswer:
      'Common CSS selector types include Universal (*), Type/Element (div, p), Class (.btn), ID (#header), Attribute ([type="submit"]), Group (h1, h2), Combinators (child >, descendant, adjacent sibling +), Pseudo-classes (:hover, :nth-child), and Pseudo-elements (::before, ::after).',
  },
  {
    round: 2,
    question: 'What is an element selector?',
    difficulty: 'Easy',
    keypoints: [
      'Targets HTML elements by their tag name directly (e.g. p, h1, a, table)',
      'Applies to all occurrences of that tag throughout the document',
      'Lowest specificity score among named selectors (0, 0, 0, 1)',
    ],
    modelAnswer:
      'An element selector (or type selector) targets elements by their HTML tag name, such as p { line-height: 1.6; } or h1 { font-weight: bold; }. It applies to all matching tags in the document and carries a specificity value of 0,0,0,1.',
  },
  {
    round: 2,
    question: 'What is a class selector?',
    difficulty: 'Easy',
    keypoints: [
      'Targets elements with a specified class attribute prefixed by a dot (.)',
      'Example: .btn { padding: 8px 16px; }',
      'Can be applied to multiple elements on the same page',
      'Specificity value of 0, 0, 1, 0',
    ],
    modelAnswer:
      'A class selector targets elements possessing a specific class attribute using a dot prefix, such as .card { border-radius: 8px; }. Classes can be reused on any number of elements and have a specificity value of 0,0,1,0.',
  },
  {
    round: 2,
    question: 'What is an ID selector?',
    difficulty: 'Easy',
    keypoints: [
      'Targets an element with a unique id attribute prefixed by a hash (#)',
      'Example: #navbar { position: fixed; }',
      'Must be unique per HTML page',
      'High specificity value of 0, 1, 0, 0',
    ],
    modelAnswer:
      'An ID selector targets a unique element by its id attribute using a hash symbol, such as #main-nav { background: #fff; }. Since IDs must be unique per document, it applies to only one element and carries a high specificity score of 0,1,0,0.',
  },
  {
    round: 2,
    question: 'What is the universal selector?',
    difficulty: 'Easy',
    keypoints: [
      'Denoted by an asterisk (*)',
      'Matches every single element in the DOM tree',
      'Commonly used for CSS resets: * { box-sizing: border-box; margin: 0; padding: 0; }',
      'Carries zero (0, 0, 0, 0) specificity',
    ],
    modelAnswer:
      'The universal selector is written as an asterisk (*) and selects every element in the HTML document. It carries zero specificity and is frequently used for global resets, such as * { box-sizing: border-box; }.',
  },
  {
    round: 2,
    question: 'What is a group selector?',
    difficulty: 'Easy',
    keypoints: [
      'Allows styling multiple selectors with the same declarations separated by commas',
      'Example: h1, h2, h3 { font-family: "Inter", sans-serif; }',
      'Reduces code repetition and keeps stylesheets DRY (Don\'t Repeat Yourself)',
    ],
    modelAnswer:
      'A group selector combines multiple selectors separated by commas to apply identical rules to all of them at once (e.g., h1, h2, h3 { color: #1e293b; }). This eliminates duplicate CSS and keeps stylesheets concise.',
  },
  {
    round: 2,
    question: 'What is an attribute selector?',
    difficulty: 'Easy',
    keypoints: [
      'Targets elements based on the presence or value of an attribute inside brackets [ ]',
      'Examples: input[type="text"], a[href^="https"], img[alt]',
      'Carries the same specificity as a class selector (0, 0, 1, 0)',
    ],
    modelAnswer:
      'An attribute selector selects elements based on an attribute or attribute value using square brackets, such as input[type="password"] or a[target="_blank"]. It carries a specificity of 0,0,1,0, identical to a class selector.',
  },
  {
    round: 2,
    question: 'What are pseudo-classes?',
    difficulty: 'Medium',
    keypoints: [
      'Keyword added to a selector prefixed by a single colon (:)',
      'Defines a special state of an element',
      'Examples: :hover, :focus, :active, :visited, :first-child, :nth-child(even), :checked',
      'Specificity value of 0, 0, 1, 0',
    ],
    modelAnswer:
      'A pseudo-class is used to define a special state of an element, prefixed with a single colon (:). Examples include user interactions (:hover, :focus), structural states (:first-child, :nth-child(2)), or form states (:disabled, :checked).',
  },
  {
    round: 2,
    question: 'What are pseudo-elements?',
    difficulty: 'Medium',
    keypoints: [
      'Keyword added to a selector prefixed by double colons (::)',
      'Styles a specific part of an element or generates virtual content',
      'Examples: ::before, ::after, ::first-letter, ::first-line, ::placeholder, ::selection',
      'Specificity value of 0, 0, 0, 1 (treated as an element)',
    ],
    modelAnswer:
      'A pseudo-element styles a specific sub-part of an element or injects virtual decorative elements into the DOM, prefixed with a double colon (::). Popular examples are ::before and ::after (requiring content: ""), ::first-letter, and ::placeholder.',
  },
  {
    round: 2,
    question: 'What is the difference between a class and an ID?',
    difficulty: 'Easy',
    keypoints: [
      'Class (.name): Reusable across multiple elements on a page, lower specificity (0,0,1,0)',
      'ID (#name): Must be unique per HTML page, higher specificity (0,1,0,0)',
      'Best practice: Use classes for styling and IDs for JavaScript DOM anchors or URL fragment links',
    ],
    modelAnswer:
      'A class can be reused across any number of HTML elements and carries lower specificity (0,0,1,0). An ID must be unique to a single element per document and carries much higher specificity (0,1,0,0). For scalable stylesheets, classes are preferred for styling.',
  },
  {
    round: 2,
    question: 'Can multiple elements have the same class?',
    difficulty: 'Easy',
    keypoints: [
      'Yes, absolutely',
      'Classes are designed specifically for reusability across multiple elements',
      'Promotes DRY CSS architecture and consistent design tokens',
    ],
    modelAnswer:
      'Yes. Multiple elements can and should share the same class name whenever they need identical styling. Reusable classes are the foundation of modular, maintainable CSS.',
  },
  {
    round: 2,
    question: 'Can multiple elements have the same ID?',
    difficulty: 'Easy',
    keypoints: [
      'No, invalid HTML',
      'HTML specification requires every id attribute to be unique within a document',
      'Duplicate IDs break JavaScript getElementById, accessibility labels, and URL fragment hashing',
    ],
    modelAnswer:
      'No. In valid HTML, an ID must be strictly unique to a single element per document. Using duplicate IDs causes bugs with JavaScript APIs like document.getElementById(), breaks accessibility associations, and violates HTML5 specifications.',
  },
  {
    round: 2,
    question: 'What is CSS specificity?',
    difficulty: 'Medium',
    keypoints: [
      'Algorithm browsers use to resolve style conflicts when multiple rules target the same element',
      'Determines which declaration is applied',
      'Calculated as a 4-part weight: [Inline, IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements]',
    ],
    modelAnswer:
      'CSS specificity is the ranking system browsers use to determine which style rule takes precedence when multiple selectors target the exact same element. The selector with the highest specificity score wins.',
  },
  {
    round: 2,
    question: 'How does CSS specificity work?',
    difficulty: 'Medium',
    keypoints: [
      '4-column calculation: (Inline, IDs, Classes, Elements)',
      'Inline styles = 1,0,0,0',
      'ID selectors = 0,1,0,0',
      'Class, attribute, and pseudo-class selectors = 0,0,1,0',
      'Element and pseudo-element selectors = 0,0,0,1',
      'Universal (*), combinators (+, >, ~), and :where() carry 0,0,0,0',
      'Comparison starts from leftmost column; higher number wins regardless of counts in lower columns',
    ],
    modelAnswer:
      'Specificity is calculated across 4 categories: (Inline, ID, Class/Attribute/Pseudo-class, Element/Pseudo-element). For example, #nav ul li.active has score 0,1,1,2. If two competing rules have the exact same specificity score, the one declared later in the stylesheet wins via cascade.',
  },
  {
    round: 2,
    question: 'What is the CSS cascade?',
    difficulty: 'Medium',
    keypoints: [
      'Core algorithm determining final property value applied to each element',
      'Considers Origin and Importance (user-agent vs author vs !important)',
      'Specificity (which selector has higher weight)',
      'Source Order (rules declared later override earlier ones)',
    ],
    modelAnswer:
      'The CSS cascade is the fundamental mechanism that resolves conflicting declarations. It evaluates rules in order of: 1) Origin and Importance (Author, User, User-Agent, and !important), 2) Specificity of selectors, and 3) Source order, where the latest declaration wins when all else is equal.',
  },
  {
    round: 2,
    question: 'What is inheritance in CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Mechanism where child elements inherit certain property values from their parent elements',
      'Typographic properties inherit by default (color, font-family, font-size, line-height)',
      'Box model properties do not inherit by default (margin, padding, border, width, background)',
      'Can be explicitly forced using the inherit keyword',
    ],
    modelAnswer:
      'Inheritance is the process where child elements automatically adopt certain styling properties from their parent elements. Text-related properties like color, font-family, and text-align inherit naturally, whereas layout and box-model properties like padding, border, and width do not inherit by default.',
  },
  {
    round: 2,
    question: 'What is the !important rule?',
    difficulty: 'Medium',
    keypoints: [
      'Appended to a CSS property value to override all normal specificity and cascade rules',
      'Syntax: color: red !important;',
      'Can only be overridden by another !important rule with equal or higher specificity, or declared later',
      'Best practice: Avoid in general stylesheets; use sparingly only for utility overrides or third-party widget fixes',
    ],
    modelAnswer:
      'The !important rule gives a declaration maximum priority, overriding any other author stylesheet declarations regardless of specificity. While effective for emergency overrides or utility classes, overusing it breaks the natural cascade and makes stylesheets hard to maintain.',
  },
  {
    round: 2,
    question: 'What are CSS comments?',
    difficulty: 'Easy',
    keypoints: [
      'Syntax: /* comment text */',
      'Ignored by the browser engine',
      'Used for documentation, code organization, and temporarily disabling rules during debugging',
      'Unlike JS, CSS does not support single-line // comments in standard CSS',
    ],
    modelAnswer:
      'CSS comments are written using /* ... */ and are ignored by the browser. They are used to document sections, explain complex selector logic, and temporarily disable styles while debugging. Single-line // comments are not valid in standard vanilla CSS.',
  },

  // ==========================================
  // Round 3: CSS Box Model Questions (40-51)
  // ==========================================
  {
    round: 3,
    question: 'What is the CSS box model?',
    difficulty: 'Easy',
    keypoints: [
      'Core layout concept treating every HTML element as a rectangular box',
      'Consists of 4 concentric layers: Content, Padding, Border, and Margin',
      'Determines total space and dimensions occupied by an element on a webpage',
    ],
    modelAnswer:
      'The CSS Box Model is the foundational layout model of the web. It treats every HTML element as a rectangular box composed of four concentric layers: the innermost Content area, surrounded by Padding, enclosed by a Border, and separated from adjacent elements by Margin.',
  },
  {
    round: 3,
    question: 'What are the four parts of the box model?',
    difficulty: 'Easy',
    keypoints: [
      '1. Content (the actual text, images, or child elements)',
      '2. Padding (transparent space between content and border)',
      '3. Border (line wrapping the padding and content)',
      '4. Margin (transparent external space outside the border separating elements)',
    ],
    modelAnswer:
      'The four parts of the box model from the inside out are: 1) Content, where text and images live; 2) Padding, the internal clear area around the content; 3) Border, the visible boundary surrounding the padding; and 4) Margin, the external clearance outside the border.',
  },
  {
    round: 3,
    question: 'What is content?',
    difficulty: 'Easy',
    keypoints: [
      'Innermost rectangle of the box model',
      'Contains actual rendered data: text, images, videos, or child HTML nodes',
      'Dimensions controlled directly by width and height properties (in content-box)',
    ],
    modelAnswer:
      'Content is the innermost area of the box model where the actual element content (text, graphics, video, child elements) is rendered. Its dimensions are defined by the width and height properties in default content-box sizing.',
  },
  {
    round: 3,
    question: 'What is padding?',
    difficulty: 'Easy',
    keypoints: [
      'Space between content and border inside an element',
      'Adopts the background color or background image of the element',
      'Cannot have negative values',
      'Controlled via padding-top, padding-right, padding-bottom, padding-left or shorthand padding',
    ],
    modelAnswer:
      'Padding is the transparent spacing between the element content and its border. It is inside the element boundary, so the element background color or image shows through it. Padding values cannot be negative.',
  },
  {
    round: 3,
    question: 'What is border?',
    difficulty: 'Easy',
    keypoints: [
      'Visible perimeter line wrapped around padding and content',
      'Defined by border-width, border-style, and border-color',
      'Examples: border: 1px solid #cbd5e1; or individual sides like border-bottom',
    ],
    modelAnswer:
      'The border is the perimeter outline that encloses the padding and content areas. It is styled using border-width, border-style (e.g., solid, dashed), and border-color, or the shorthand border: 2px solid #000;.',
  },
  {
    round: 3,
    question: 'What is margin?',
    difficulty: 'Easy',
    keypoints: [
      'Clear space outside the border separating an element from neighbors',
      'Completely transparent; does not take element background color',
      'Can accept negative values (to pull elements closer or overlap)',
      'Vertical margins between block elements can collapse (margin collapsing)',
    ],
    modelAnswer:
      'Margin is the external clear space surrounding an element outside its border, used to create distance between adjacent elements. It is completely transparent, can accept negative values, and is subject to vertical margin collapsing in standard block flow.',
  },
  {
    round: 3,
    question: 'Difference between margin and padding?',
    difficulty: 'Easy',
    keypoints: [
      'Padding is INSIDE the border; Margin is OUTSIDE the border',
      'Padding shows the element background; Margin is transparent',
      'Padding cannot be negative; Margin can be negative',
      'Padding increases clickable hit-area of buttons/links; Margin does not expand clickable area',
      'Margin collapses vertically between adjacent blocks; Padding never collapses',
    ],
    modelAnswer:
      'Padding is internal space inside the element border, expanding the clickable area and displaying the element background. Margin is external space outside the border that pushes other elements away, is always transparent, supports negative values, and can collapse vertically.',
  },
  {
    round: 3,
    question: 'What is box-sizing?',
    difficulty: 'Medium',
    keypoints: [
      'CSS property that controls how the total width and height of an element are calculated',
      'Values: content-box (default browser behavior) and border-box',
      'Solves unexpected element dimension expansions when padding or borders are added',
    ],
    modelAnswer:
      'The box-sizing property determines whether padding and border are added onto the declared width and height, or absorbed inside them. It has two main values: content-box (default) and border-box.',
  },
  {
    round: 3,
    question: 'Difference between content-box and border-box?',
    difficulty: 'Medium',
    keypoints: [
      'content-box: Total width = width + padding + border (width applies only to content)',
      'border-box: Total width = width (padding and border are absorbed inside the declared width)',
      'With content-box, adding 20px padding to a 300px box makes it 340px wide, breaking layouts',
      'With border-box, a 300px box remains exactly 300px wide, shrinking content area to fit',
    ],
    modelAnswer:
      'In content-box (default), width and height apply only to content, so padding and border add extra size to the element. In border-box, the declared width and height include content, padding, and border, making sizing predictable and preventing layouts from breaking when padding is adjusted.',
  },
  {
    round: 3,
    question: 'Why is box-sizing: border-box commonly used?',
    difficulty: 'Easy',
    keypoints: [
      'Makes layout math predictable and intuitive',
      'Prevents percentage-based containers (e.g. 50% width columns) from breaking into new rows when padding is added',
      'Industry standard best practice applied globally via * { box-sizing: border-box; }',
    ],
    modelAnswer:
      'box-sizing: border-box is standard because it ensures elements match their declared dimensions exactly regardless of padding or border thickness. This makes grid calculations, responsive layouts, and multi-column designs intuitive and bug-free.',
  },
  {
    round: 3,
    question: 'How do you create equal spacing between elements?',
    difficulty: 'Easy',
    keypoints: [
      'Modern approach: Using gap property on Flexbox or CSS Grid containers (e.g., gap: 1.5rem)',
      'Traditional approach: Using margin on child elements (e.g. margin-right: 16px; :last-child { margin-right: 0; })',
      'gap avoids margin-collapse quirks and does not require :last-child overrides',
    ],
    modelAnswer:
      'The modern standard is using display: flex or display: grid on the parent container with the gap property (e.g., gap: 16px). This creates perfectly uniform spacing between items without adding unwanted outer margins on the first or last child.',
  },
  {
    round: 3,
    question: 'How do you center an element using CSS?',
    difficulty: 'Medium',
    keypoints: [
      '1. Flexbox: parent { display: flex; justify-content: center; align-items: center; }',
      '2. CSS Grid: parent { display: grid; place-items: center; }',
      '3. Block horizontal centering: element { margin: 0 auto; width: fit-content; }',
      '4. Absolute positioning: position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);',
      '5. Text/inline centering: text-align: center; on parent',
    ],
    modelAnswer:
      'The best modern methods are Flexbox (display: flex; justify-content: center; align-items: center;) or CSS Grid (display: grid; place-items: center;). For block elements horizontally, margin: 0 auto; with a specified width works well. For absolute positioning, top: 50%; left: 50%; transform: translate(-50%, -50%); centers the element.',
  },

  // ==========================================
  // Round 4: CSS Display Questions (52-58)
  // ==========================================
  {
    round: 4,
    question: 'What is the display property?',
    difficulty: 'Easy',
    keypoints: [
      'Specifies an element inner and outer display types',
      'Determines how element renders in document flow and how its children are laid out',
      'Common values: block, inline, inline-block, flex, grid, none',
    ],
    modelAnswer:
      'The display property is the most fundamental CSS layout property. It defines how an element participates in the document flow (whether it stacks or flows inline) and how its direct child elements are formatted (e.g., as block, flex, or grid items).',
  },
  {
    round: 4,
    question: 'Difference between display: block, display: inline, and display: inline-block?',
    difficulty: 'Medium',
    keypoints: [
      'block: Starts on new line, takes full container width (100%), respects width, height, margin, and padding (div, p, h1)',
      'inline: Flows along text without line breaks, width/height ignored, vertical margins/padding do not push other elements (span, a, strong)',
      'inline-block: Flows inline with surrounding text like inline, but respects width, height, padding, and vertical margins like block (button, img, input)',
    ],
    modelAnswer:
      'A block element starts on a new line and spans 100% width, respecting all dimensions and margins. An inline element flows horizontally within text, taking only content width and ignoring width, height, and vertical spacing. An inline-block element flows horizontally like inline but respects width, height, padding, and margins like a block element.',
  },
  {
    round: 4,
    question: 'What is display: none?',
    difficulty: 'Easy',
    keypoints: [
      'Completely removes element from visual rendering and normal document flow',
      'Element takes up ZERO physical space on the page',
      'Child elements are also completely hidden',
      'Removed from accessibility tree (screen readers skip it)',
    ],
    modelAnswer:
      'display: none completely hides an element and removes it from the document layout as if it did not exist in the DOM. It occupies zero physical space on the page and is ignored by screen readers.',
  },
  {
    round: 4,
    question: 'Difference between display: none and visibility: hidden?',
    difficulty: 'Medium',
    keypoints: [
      'display: none removes element from layout flow; takes NO space on page',
      'visibility: hidden hides element visually, but RETAINS its original space/box in the layout flow',
      'display: none child elements cannot be made visible; visibility: hidden children can be shown via visibility: visible',
      'display: none causes DOM reflow; visibility: hidden only triggers repaint',
    ],
    modelAnswer:
      'display: none removes the element from document flow completely, collapsing its space to zero. In contrast, visibility: hidden makes the element invisible while preserving its exact dimensions and empty space in the page layout.',
  },
  {
    round: 4,
    question: 'Difference between display: none and opacity: 0?',
    difficulty: 'Medium',
    keypoints: [
      'display: none removes element from layout; no space occupied, cannot receive clicks or focus',
      'opacity: 0 makes element fully transparent, but it still occupies layout space AND can still receive mouse clicks, focus, and pointer events (unless pointer-events: none is added)',
      'opacity can be smoothly animated with CSS transitions; display cannot be animated smoothly',
    ],
    modelAnswer:
      'display: none removes the element and its space entirely, disabling all interactions. opacity: 0 makes the element fully transparent while keeping its space, DOM layout, and clickable interactivity intact. Unlike display: none, opacity can be smoothly animated with CSS transitions.',
  },
  {
    round: 4,
    question: 'What is display: flex?',
    difficulty: 'Easy',
    keypoints: [
      'Turns element into a flex container and direct children into flex items',
      'Enables 1-dimensional layout model (row or column)',
      'Provides powerful alignment, spacing, item reordering, and flexible growth/shrinkage',
    ],
    modelAnswer:
      'display: flex enables the Flexible Box layout module on a container, transforming its direct children into flex items. It provides a powerful one-dimensional system for aligning, distributing space, and sizing elements along a row or column.',
  },
  {
    round: 4,
    question: 'What is display: grid?',
    difficulty: 'Easy',
    keypoints: [
      'Turns element into a grid container and children into grid items',
      'Enables 2-dimensional layout model (rows AND columns simultaneously)',
      'Ideal for page scaffolds, complex dashboards, photo galleries, and card layouts',
    ],
    modelAnswer:
      'display: grid enables the CSS Grid layout module, creating a two-dimensional layout system that handles both rows and columns at the same time. It is the most robust tool for complex page layouts, dashboards, and structured components.',
  },

  // ==========================================
  // Round 5: CSS Position Questions (59-67)
  // ==========================================
  {
    round: 5,
    question: 'What is the position property in CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Controls how an element is positioned in the document flow and viewport',
      'Values: static, relative, absolute, fixed, sticky',
      'Coordinates top, right, bottom, left and z-index only take effect when position is non-static',
    ],
    modelAnswer:
      'The position property dictates the positioning context of an element. It accepts five values: static, relative, absolute, fixed, and sticky. Positioning offsets (top, bottom, left, right) and z-index only function on elements with a non-static position.',
  },
  {
    round: 5,
    question: 'What is static positioning?',
    difficulty: 'Easy',
    keypoints: [
      'Default positioning for all HTML elements (position: static)',
      'Elements flow naturally according to normal document order',
      'top, right, bottom, left, and z-index properties have NO effect on static elements',
    ],
    modelAnswer:
      'position: static is the default value for every HTML element. Elements render in natural document flow, and offset properties (top, right, bottom, left) and z-index have no effect on them.',
  },
  {
    round: 5,
    question: 'What is relative positioning?',
    difficulty: 'Medium',
    keypoints: [
      'Positioned relative to its NORMAL original position in the document flow',
      'Element retains its original physical space in the layout (no collapsing for neighbors)',
      'Offsetting with top/left visually shifts element without disturbing adjacent elements',
      'Crucial as reference anchor parent for child elements with position: absolute',
    ],
    modelAnswer:
      'position: relative offsets an element relative to where it would naturally sit in document flow, without collapsing the space it originally occupied. It is also commonly used to establish a positioning context for absolutely positioned children.',
  },
  {
    round: 5,
    question: 'What is absolute positioning?',
    difficulty: 'Medium',
    keypoints: [
      'Element is removed completely from normal document flow (occupies zero layout space)',
      'Positioned relative to its nearest positioned ancestor (ancestor with non-static position)',
      'If no positioned ancestor exists, it positions relative to initial containing block (<html> / viewport)',
    ],
    modelAnswer:
      'position: absolute removes the element completely from document flow and positions it relative to its nearest ancestor that has a position other than static. If no such ancestor exists, it positions relative to the root viewport.',
  },
  {
    round: 5,
    question: 'What is fixed positioning?',
    difficulty: 'Medium',
    keypoints: [
      'Element is removed from document flow',
      'Positioned relative to the browser viewport window',
      'Stays pinned in the exact same place during page scrolling',
      'Common for sticky headers, floating action buttons (FAB), modals, and back-to-top buttons',
    ],
    modelAnswer:
      'position: fixed removes the element from normal flow and pins it relative to the browser viewport. As the user scrolls, the element stays fixed in place on the screen. It is frequently used for fixed navigation bars and floating buttons.',
  },
  {
    round: 5,
    question: 'What is sticky positioning?',
    difficulty: 'Medium',
    keypoints: [
      'Hybrid between relative and fixed positioning based on scroll position',
      'Treated as position: relative until scroll threshold is reached, then "sticks" like position: fixed',
      'Requires at least one offset property (e.g. top: 0)',
      'Remains sticky only within its parent container boundary',
    ],
    modelAnswer:
      'position: sticky acts as relative positioning until the user scrolls past a specified threshold (like top: 0), at which point it sticks in place like fixed positioning. It stays pinned only within the boundaries of its parent container.',
  },
  {
    round: 5,
    question: 'Difference between absolute and relative positioning?',
    difficulty: 'Medium',
    keypoints: [
      'Relative stays in document flow; its original space is preserved; offsets move it from its normal position',
      'Absolute is removed from document flow; its original space collapses; offsets move it relative to nearest positioned ancestor',
      'Relative is often used on parents; Absolute is used on children',
    ],
    modelAnswer:
      'A relative element remains in the document flow, keeping its original footprint while shifting visually from its normal location. An absolute element is completely removed from document flow, leaving no space behind, and positions itself relative to its nearest positioned ancestor.',
  },
  {
    round: 5,
    question: 'What is the z-index property?',
    difficulty: 'Medium',
    keypoints: [
      'Specifies the stacking order of overlapping elements along the Z-axis (towards or away from viewer)',
      'Higher z-index value renders on top of lower z-index values',
      'Accepts integers (positive, negative, 0) and auto',
      'Only works on positioned elements (relative, absolute, fixed, sticky) or flex/grid items',
    ],
    modelAnswer:
      'z-index controls the 3D stacking order of overlapping elements along the z-axis (depth). Elements with higher z-index values appear on top of elements with lower values. It only works on elements with a non-static position or flex/grid child items.',
  },
  {
    round: 5,
    question: 'What is a stacking context in CSS?',
    difficulty: 'Hard',
    keypoints: [
      '3D conceptual hierarchy in which a set of elements are rendered along the z-axis',
      'Formed by root element, position + z-index !== auto, opacity < 1, transform, filter, will-change',
      'z-index is strictly isolated within its own stacking context (child with z-index: 999 cannot escape a parent with z-index: 1)',
    ],
    modelAnswer:
      'A stacking context is a three-dimensional layering scope formed by specific CSS properties (such as position with a z-index, opacity below 1, or transform). An element z-index only competes within its parent stacking context and cannot break out to overlap elements in higher ancestor stacking contexts.',
  },

  // ==========================================
  // Round 6: CSS Flexbox Questions (68-78)
  // ==========================================
  {
    round: 6,
    question: 'What is Flexbox?',
    difficulty: 'Easy',
    keypoints: [
      'Flexible Box Layout module in CSS',
      'Designed for one-dimensional layouts (arranging items along row OR column)',
      'Distributes space and aligns items efficiently even when sizes are dynamic or unknown',
    ],
    modelAnswer:
      'Flexbox (Flexible Box Layout) is a CSS layout mode designed for arranging items in a single dimension (either as a row or as a column). It provides flexible space distribution, alignment, and ordering of elements within a container.',
  },
  {
    round: 6,
    question: 'What are flex containers and flex items?',
    difficulty: 'Easy',
    keypoints: [
      'Flex container: Parent element where display: flex or inline-flex is declared',
      'Flex items: Direct child elements of the flex container',
      'Container properties (justify-content, align-items, flex-direction) control overall layout',
      'Item properties (flex-grow, flex-shrink, align-self) control individual behavior',
    ],
    modelAnswer:
      'A flex container is the parent element with display: flex applied to it. The immediate child elements inside it automatically become flex items. Container properties govern overall distribution, while item properties dictate individual sizing and alignment.',
  },
  {
    round: 6,
    question: 'What is flex-direction?',
    difficulty: 'Easy',
    keypoints: [
      'Defines the main axis direction along which flex items are laid out',
      'Values: row (default, left to right), row-reverse, column (top to bottom), column-reverse',
      'Switching from row to column swaps the main axis and cross axis',
    ],
    modelAnswer:
      'flex-direction sets the direction of the main axis for laying out flex items. Values include row (default horizontal), row-reverse, column (vertical stack), and column-reverse. Changing direction reverses the roles of the main and cross axes.',
  },
  {
    round: 6,
    question: 'What is justify-content?',
    difficulty: 'Easy',
    keypoints: [
      'Aligns flex items along the MAIN axis',
      'Values: flex-start, flex-end, center, space-between, space-around, space-evenly',
      'Distributes remaining unused space across items',
    ],
    modelAnswer:
      'justify-content aligns and distributes flex items along the main axis. Common values include flex-start, center, flex-end, space-between (items pushed to edges), and space-evenly (equal gaps between and outside items).',
  },
  {
    round: 6,
    question: 'What is align-items?',
    difficulty: 'Easy',
    keypoints: [
      'Aligns flex items along the CROSS axis (perpendicular to main axis)',
      'Values: stretch (default), flex-start, flex-end, center, baseline',
      'In a row layout, align-items controls vertical alignment of items',
    ],
    modelAnswer:
      'align-items controls the alignment of flex items along the cross axis (perpendicular to the main axis). In a standard horizontal row layout, align-items controls vertical alignment with values like stretch, center, flex-start, and flex-end.',
  },
  {
    round: 6,
    question: 'What is align-content?',
    difficulty: 'Medium',
    keypoints: [
      'Aligns multiple flex lines along the cross axis when there is extra space',
      'Only has an effect when flex-wrap: wrap is enabled and items wrap into multiple lines',
      'Values: flex-start, center, space-between, space-around, stretch',
    ],
    modelAnswer:
      'align-content aligns multiple lines of flex items along the cross axis. It only takes effect in multi-line flex containers where flex-wrap: wrap is enabled and there is leftover vertical space in the container.',
  },
  {
    round: 6,
    question: 'What is flex-wrap?',
    difficulty: 'Easy',
    keypoints: [
      'Controls whether flex items are forced onto a single line or allowed to wrap onto multiple lines',
      'Values: nowrap (default), wrap, wrap-reverse',
      'Essential for responsive card lists and tag badge collections',
    ],
    modelAnswer:
      'flex-wrap controls whether flex items stay squeezed on a single line (nowrap, default) or wrap onto additional lines (wrap) when container width is exceeded. It is crucial for responsive navigation bars, tags, and card lists.',
  },
  {
    round: 6,
    question: 'Difference between justify-content and align-items?',
    difficulty: 'Easy',
    keypoints: [
      'justify-content works on the MAIN axis (horizontal in row, vertical in column)',
      'align-items works on the CROSS axis (vertical in row, horizontal in column)',
      'In flex-direction: row, justify-content = horizontal, align-items = vertical',
      'In flex-direction: column, justify-content = vertical, align-items = horizontal',
    ],
    modelAnswer:
      'The difference is their axis: justify-content aligns items along the main axis, while align-items aligns items across the cross axis. In a standard row, justify-content controls horizontal spacing and align-items controls vertical alignment.',
  },
  {
    round: 6,
    question: 'What are flex-grow, flex-shrink, and flex-basis?',
    difficulty: 'Medium',
    keypoints: [
      'flex-grow: Factor determining how much available free space an item absorbs (default 0)',
      'flex-shrink: Factor determining how much an item shrinks when space is insufficient (default 1)',
      'flex-basis: Initial default size of an item before growing or shrinking (default auto)',
      'Shorthand: flex: <grow> <shrink> <basis>',
    ],
    modelAnswer:
      'flex-grow specifies how much leftover container space an item should absorb (0 = none). flex-shrink defines how readily an item shrinks when space runs out (1 = default shrink). flex-basis defines the initial size of the item before space is distributed (e.g., 200px or auto).',
  },
  {
    round: 6,
    question: 'What does flex: 1 mean?',
    difficulty: 'Medium',
    keypoints: [
      'Shorthand equivalent to flex: 1 1 0% (flex-grow: 1, flex-shrink: 1, flex-basis: 0%)',
      'Causes item to grow and absorb equal share of available container space',
      'All siblings with flex: 1 will have exactly identical widths regardless of initial content size',
    ],
    modelAnswer:
      'flex: 1 is a shorthand for flex: 1 1 0%. It tells the flex item to grow to take up available space, shrink if necessary, with an initial basis of 0. Multiple siblings with flex: 1 will distribute container space equally among themselves.',
  },
  {
    round: 6,
    question: 'How do you center a div using Flexbox?',
    difficulty: 'Easy',
    keypoints: [
      'On parent container:',
      'display: flex;',
      'justify-content: center; /* centers along main axis */',
      'align-items: center; /* centers along cross axis */',
      'Optional: min-height: 100vh; for full-screen centering',
    ],
    modelAnswer:
      'To center a div both horizontally and vertically with Flexbox, apply display: flex; justify-content: center; align-items: center; to its parent container (with a defined height or min-height: 100vh).',
  },

  // ==========================================
  // Round 7: CSS Grid Questions (79-88)
  // ==========================================
  {
    round: 7,
    question: 'What is CSS Grid?',
    difficulty: 'Easy',
    keypoints: [
      'Two-dimensional layout system built into CSS',
      'Handles both columns AND rows simultaneously',
      'Allows precise placement of items into defined grid tracks and areas',
    ],
    modelAnswer:
      'CSS Grid is a 2D layout system for the web that allows developers to design complex responsive layouts arranged into rows and columns simultaneously, with full control over alignment, sizing, and overlapping.',
  },
  {
    round: 7,
    question: 'Difference between Flexbox and CSS Grid?',
    difficulty: 'Medium',
    keypoints: [
      'Flexbox is 1-dimensional (content-first; row OR column)',
      'Grid is 2-dimensional (layout-first; rows AND columns together)',
      'Flexbox is ideal for UI components (navbars, button groups, card headers)',
      'Grid is ideal for overall page layouts, galleries, dashboards, and structured matrices',
    ],
    modelAnswer:
      'Flexbox is one-dimensional (content-driven, managing rows or columns individually), making it perfect for smaller components and linear alignment. CSS Grid is two-dimensional (layout-driven, orchestrating rows and columns together), making it best for page skeletons, galleries, and complex multi-column grids.',
  },
  {
    round: 7,
    question: 'What is grid-template-columns and grid-template-rows?',
    difficulty: 'Easy',
    keypoints: [
      'Defines the track sizing functions for columns and rows in a grid',
      'Examples: grid-template-columns: 200px 1fr 2fr; or repeat(3, 1fr);',
      'Each argument creates a track with the specified dimension',
    ],
    modelAnswer:
      'grid-template-columns and grid-template-rows define the line names and track sizing functions of the grid columns and rows. For example, grid-template-columns: 250px 1fr; creates a fixed 250px sidebar and a flexible content column.',
  },
  {
    round: 7,
    question: 'What is the fr (fractional) unit?',
    difficulty: 'Easy',
    keypoints: [
      'Represents a fraction of the available free space in the grid container',
      'Calculated after all fixed units (px, rem) have been allocated',
      'Example: grid-template-columns: 1fr 2fr; splits available space into 1/3 and 2/3',
    ],
    modelAnswer:
      'The fr unit represents a fraction of the available free space in the grid container. For example, grid-template-columns: 1fr 3fr splits free space so that the second column receives three times the width of the first column.',
  },
  {
    round: 7,
    question: 'What is grid-gap (gap)?',
    difficulty: 'Easy',
    keypoints: [
      'Sets gutter spacing between grid rows and columns',
      'Shorthand: gap: <row-gap> <column-gap> (e.g. gap: 20px; or gap: 1rem 2rem;)',
      'Does not add spacing on outer edges of the grid container',
    ],
    modelAnswer:
      'gap (formerly grid-gap) defines the gutters between rows and columns in a grid or flex container without adding extra margin around the outer edges. Syntax: gap: 24px; or gap: 16px 24px; (row-gap column-gap).',
  },
  {
    round: 7,
    question: 'What is repeat() in CSS Grid?',
    difficulty: 'Easy',
    keypoints: [
      'Function that repeats track listings without manual repetition',
      'Syntax: repeat(count, track-size)',
      'Example: repeat(4, 1fr) is identical to 1fr 1fr 1fr 1fr',
    ],
    modelAnswer:
      'repeat() is a Grid function that represents a recurring track pattern. For example, grid-template-columns: repeat(12, 1fr); cleanly defines a 12-column grid instead of writing 1fr twelve times.',
  },
  {
    round: 7,
    question: 'What is minmax() function?',
    difficulty: 'Medium',
    keypoints: [
      'Defines a size range with a minimum and maximum boundary for grid tracks',
      'Syntax: minmax(min, max)',
      'Example: minmax(200px, 1fr) ensures track never shrinks below 200px but can expand freely',
    ],
    modelAnswer:
      'minmax() sets a minimum and maximum size constraint on a grid track. For instance, grid-template-columns: minmax(200px, 1fr) guarantees that the column never shrinks below 200px, but expands flexibly to fill available room.',
  },
  {
    round: 7,
    question: 'How do auto-fit and auto-fill work in Grid?',
    difficulty: 'Medium',
    keypoints: [
      'Used inside repeat() with minmax() for responsive grids WITHOUT media queries',
      'auto-fill creates as many tracks as possible even if empty (leaving ghost tracks)',
      'auto-fit collapses empty tracks to 0 and stretches filled tracks to fill container',
      'Classic pattern: repeat(auto-fit, minmax(280px, 1fr))',
    ],
    modelAnswer:
      'auto-fit and auto-fill automatically determine the number of columns based on container width. auto-fill keeps empty tracks occupying space, whereas auto-fit collapses empty tracks so that existing items stretch to fill the entire container width.',
  },
  {
    round: 7,
    question: 'What are grid template areas?',
    difficulty: 'Medium',
    keypoints: [
      'Specifies named grid areas to visualize layout directly in CSS',
      'Syntax: grid-template-areas: "header header" "sidebar main" "footer footer";',
      'Items assigned via grid-area: header;',
      'Greatly improves layout readability and responsiveness by redefining areas inside media queries',
    ],
    modelAnswer:
      'grid-template-areas allows naming layout regions directly using ASCII-art style strings (e.g., "header header" "sidebar main"). Child items use grid-area: sidebar to bind to those regions, making full page layouts highly readable.',
  },
  {
    round: 7,
    question: 'When should you use Grid vs Flexbox?',
    difficulty: 'Medium',
    keypoints: [
      'Use Grid: Overall page layouts, card galleries, 2D dashboards where both rows and columns must align',
      'Use Flexbox: 1D linear layouts, navigation bars, button clusters, form fields, aligning icons with text',
      'Both work harmoniously together (Grid for layout scaffold, Flexbox for internal component contents)',
    ],
    modelAnswer:
      'Use CSS Grid when building two-dimensional layouts where alignment across both rows and columns is needed (e.g. page scaffolds, photo grids). Use Flexbox for one-dimensional layouts where items flow in a single direction (e.g. navbars, card headers, button groups).',
  },

  // ==========================================
  // Round 8: Responsive Design & Media Queries (89-97)
  // ==========================================
  {
    round: 8,
    question: 'What is responsive web design (RWD)?',
    difficulty: 'Easy',
    keypoints: [
      'Approach where web applications dynamically adapt layout and styling to any screen size or device',
      'Key pillars: Fluid grid layouts, flexible images, and CSS media queries',
      'Ensures optimal usability on mobile phones, tablets, laptops, and desktop monitors',
    ],
    modelAnswer:
      'Responsive Web Design (RWD) is the design and development practice that enables a website to adapt fluidly to the screen size, orientation, and resolution of any device using fluid grids, flexible media, and CSS media queries.',
  },
  {
    round: 8,
    question: 'What is a viewport meta tag and why is it needed?',
    difficulty: 'Easy',
    keypoints: [
      'Syntax: <meta name="viewport" content="width=device-width, initial-scale=1.0">',
      'Instructs mobile browsers to set viewport width to the device screen width',
      'Prevents mobile browsers from zooming out to render pages as a tiny 980px desktop view',
    ],
    modelAnswer:
      'The viewport meta tag (<meta name="viewport" content="width=device-width, initial-scale=1.0">) tells mobile browsers to scale the page to the device actual screen width at a 1:1 ratio, preventing automatic zoomed-out desktop rendering.',
  },
  {
    round: 8,
    question: 'What are media queries?',
    difficulty: 'Easy',
    keypoints: [
      'CSS feature allowing conditional styling based on device characteristics',
      'Tests screen width (min-width, max-width), orientation, resolution, and color-scheme',
      'Core mechanism for responsive design breakpoints',
    ],
    modelAnswer:
      'Media queries are CSS rules that apply specific styling blocks only when certain device conditions are met, such as viewport width, orientation (portrait/landscape), or user preferences (prefers-color-scheme).',
  },
  {
    round: 8,
    question: 'Syntax of a media query?',
    difficulty: 'Easy',
    keypoints: [
      '@media [media-type] and (condition) { selector { ... } }',
      'Example: @media screen and (min-width: 768px) { .sidebar { display: block; } }',
      'Can combine conditions using and, or (comma), and not operators',
    ],
    modelAnswer:
      'The syntax is @media [media-type] and (feature: value) { /* styles */ }. For example: @media (min-width: 768px) { .container { max-width: 720px; } } applies styles when the viewport is at least 768 pixels wide.',
  },
  {
    round: 8,
    question: 'What is mobile-first design?',
    difficulty: 'Easy',
    keypoints: [
      'Designing and writing base CSS for mobile viewports first without media queries',
      'Progressively enhancing layout for larger screens using @media (min-width: ...)',
      'Optimizes mobile performance and encourages content prioritization',
    ],
    modelAnswer:
      'Mobile-first design is the practice of writing default base styles tailored for mobile screens first, then progressively enhancing the layout for tablets and desktops using min-width media queries. It prioritizes essential content and mobile performance.',
  },
  {
    round: 8,
    question: 'Difference between mobile-first and desktop-first approaches?',
    difficulty: 'Medium',
    keypoints: [
      'Mobile-first: Uses min-width queries; base styles are mobile; adds layout complexity as screen grows',
      'Desktop-first: Uses max-width queries; base styles are desktop; removes or overrides styles as screen shrinks',
      'Mobile-first is faster and more bandwidth-efficient for mobile users',
    ],
    modelAnswer:
      'Mobile-first starts with mobile styles as the default and layers on complexity via min-width queries. Desktop-first builds full desktop layouts as default and scales down or hides features via max-width queries. Mobile-first is preferred in modern web development.',
  },
  {
    round: 8,
    question: 'What are common responsive breakpoints?',
    difficulty: 'Easy',
    keypoints: [
      'Mobile: < 640px',
      'Tablet: 640px – 768px (sm / md)',
      'Laptop / Desktop: 1024px (lg)',
      'Large screens: 1280px (xl) and 1536px (2xl)',
      'Aligns with standard industry conventions like Tailwind CSS breakpoints',
    ],
    modelAnswer:
      'Common standard breakpoints include: 640px (large mobile/small tablet), 768px (tablets), 1024px (laptops/desktops), 1280px (wide desktop), and 1536px (ultra-wide monitors).',
  },
  {
    round: 8,
    question: 'What is fluid typography?',
    difficulty: 'Medium',
    keypoints: [
      'Typography that scales smoothly and proportionally between minimum and maximum screen sizes',
      'Eliminates abrupt font-size jumps at hard media query breakpoints',
      'Implemented using viewport units and CSS clamp()',
    ],
    modelAnswer:
      'Fluid typography allows font sizes to scale smoothly and proportionally across viewport widths instead of jumping abruptly at predefined media query breakpoints, typically achieved using CSS clamp().',
  },
  {
    round: 8,
    question: 'How do clamp(), min(), and max() functions work in CSS?',
    difficulty: 'Medium',
    keypoints: [
      'clamp(min, preferred, max): Constrains value between lower and upper bound (e.g. font-size: clamp(1rem, 2.5vw, 2rem))',
      'min(a, b): Selects smallest value from comma-separated expressions (e.g. width: min(100%, 800px))',
      'max(a, b): Selects largest value from comma-separated expressions',
    ],
    modelAnswer:
      'clamp(min, val, max) sets a value that fluctuates with viewport size but never drops below min or exceeds max (e.g. font-size: clamp(1rem, 4vw, 2.5rem)). min() picks the smallest value, and max() picks the largest value among given arguments.',
  },

  // ==========================================
  // Round 9: CSS Units & Typography (98-106)
  // ==========================================
  {
    round: 9,
    question: 'Difference between absolute and relative units?',
    difficulty: 'Easy',
    keypoints: [
      'Absolute units: Fixed physical dimensions that do not change based on screen or font size (px, pt, cm, in)',
      'Relative units: Dimensions calculated relative to another value like parent element, root font size, or viewport (rem, em, %, vw, vh)',
      'Relative units are essential for responsive design and user accessibility',
    ],
    modelAnswer:
      'Absolute units (like px, pt, cm) represent fixed dimensions that do not change based on parent or screen context. Relative units (like rem, em, %, vw, vh) scale dynamically relative to font sizes, parent elements, or the viewport, making them vital for responsive design.',
  },
  {
    round: 9,
    question: 'What is px?',
    difficulty: 'Easy',
    keypoints: [
      'Pixels (px)',
      'Absolute CSS unit representing one device-independent pixel (1/96th of an inch)',
      'Guarantees exact geometric dimensions but does not scale with user browser font preferences',
    ],
    modelAnswer:
      'px (pixel) is an absolute unit of measurement in CSS equivalent to 1/96 of an inch. While reliable for thin borders and shadows, using px for body text can hinder accessibility if users increase their browser default font size.',
  },
  {
    round: 9,
    question: 'Difference between em and rem?',
    difficulty: 'Medium',
    keypoints: [
      'rem (root em): Relative to font size of the ROOT <html> element (usually 16px by default; 1rem = 16px)',
      'em: Relative to the font size of its IMMEDIATE parent element',
      'Compound scaling issue: Nested ems multiply (e.g., 2em inside 2em = 4em)',
      'rems prevent compounding and provide consistent typography across the site',
    ],
    modelAnswer:
      'rem is relative strictly to the root <html> element font size (1rem is typically 16px). em is relative to its immediate parent font size, which can compound unpredictably in nested elements. rem is preferred for consistent spacing and typography.',
  },
  {
    round: 9,
    question: 'What are vw and vh units?',
    difficulty: 'Easy',
    keypoints: [
      'vw = Viewport Width (1vw = 1% of viewport width)',
      'vh = Viewport Height (1vh = 1% of viewport height)',
      'vmin / vmax = 1% of the smaller or larger viewport dimension',
      'Dynamic viewport units: dvh, lvh, svh account for mobile address bars',
    ],
    modelAnswer:
      'vw (viewport width) and vh (viewport height) represent percentages of the visible browser window (1vw = 1% of width, 1vh = 1% of height). They are frequently used for full-screen hero sections (min-height: 100vh) and fluid layouts.',
  },
  {
    round: 9,
    question: 'What is % in CSS and what is it relative to?',
    difficulty: 'Medium',
    keypoints: [
      'Percentage unit',
      'For width: Relative to the parent container content width',
      'For height: Relative to parent container height (only works if parent height is explicitly defined)',
      'For padding/margin (even top/bottom!): Relative to parent container WIDTH',
      'For transform translate: Relative to the ELEMENT OWN dimensions',
    ],
    modelAnswer:
      'The percentage (%) unit is relative to its containing block. For width, it is relative to parent width. Interestingly, top and bottom padding/margins in block flow are also calculated relative to parent width. In transform: translate(-50%), it is relative to the element own dimensions.',
  },
  {
    round: 9,
    question: 'What is font-family, font-size, and font-weight?',
    difficulty: 'Easy',
    keypoints: [
      'font-family: Specifies typeface list with fallback fonts (e.g. "Inter", sans-serif)',
      'font-size: Sets size of font (1rem, 16px, 1.25rem)',
      'font-weight: Sets thickness/boldness of characters (100 to 900, normal, bold)',
    ],
    modelAnswer:
      'font-family specifies the typeface and fallback priority list. font-size sets the text dimension. font-weight controls the stroke thickness of the glyphs, accepting values from 100 (thin) to 900 (black), or keywords like normal (400) and bold (700).',
  },
  {
    round: 9,
    question: 'What is line-height and letter-spacing?',
    difficulty: 'Easy',
    keypoints: [
      'line-height: Controls vertical space between lines of text (best defined unitless, e.g. 1.5)',
      'letter-spacing: Controls horizontal tracking/spacing between individual characters (e.g. 0.05em)',
      'Crucial for readability, typography balance, and accessibility',
    ],
    modelAnswer:
      'line-height controls the vertical distance between lines of text, ideally set as a unitless ratio like 1.5 for optimal readability. letter-spacing (tracking) adjusts the horizontal distance between text characters.',
  },
  {
    round: 9,
    question: 'How do you import Google Fonts into CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Method 1: HTML <link> in <head>: <link href="https://fonts.googleapis.com/css2?family=Roboto..." rel="stylesheet">',
      'Method 2: CSS @import at the very top of .css file: @import url("https://fonts.googleapis.com/...");',
      '<link> is preferred for performance because it avoids render-blocking waterfall delays',
    ],
    modelAnswer:
      'You can import Google Fonts using the <link> tag in HTML <head> or with @import url(...) at the top of your CSS file. The HTML <link> tag with preconnect is preferred because it loads asynchronously and avoids render-blocking delays.',
  },
  {
    round: 9,
    question: 'What is web-safe fonts?',
    difficulty: 'Easy',
    keypoints: [
      'Fonts pre-installed across almost all operating systems (Windows, macOS, Linux, iOS, Android)',
      'Examples: Arial, Helvetica, Times New Roman, Georgia, Courier New, Verdana',
      'Do not require downloading external font files',
      'Serve as reliable fallbacks in font-family font stacks',
    ],
    modelAnswer:
      'Web-safe fonts are universally pre-installed across almost all operating systems and devices (e.g., Arial, Georgia, Times New Roman, Verdana). They load instantly without downloading external web font assets and serve as dependable fallbacks in font stacks.',
  },

  // ==========================================
  // Round 10: Colors, Backgrounds & Effects (107-114)
  // ==========================================
  {
    round: 10,
    question: 'Different ways to define colors in CSS (HEX, RGB, RGBA, HSL)?',
    difficulty: 'Easy',
    keypoints: [
      'Color Names: red, blue, transparent',
      'Hexadecimal: #ffffff, #000000, #3b82f6',
      'RGB: rgb(255, 99, 71)',
      'RGBA: rgba(255, 99, 71, 0.5) (includes alpha opacity)',
      'HSL / HSLA: hsl(210, 100%, 50%) (Hue, Saturation, Lightness)',
      'Modern syntax: rgb(255 99 71 / 0.5)',
    ],
    modelAnswer:
      'CSS colors can be defined using Named Colors (blue), Hexadecimal codes (#3b82f6), RGB (rgb(59, 130, 246)), RGBA with alpha transparency, or HSL (Hue, Saturation, Lightness). HSL is especially intuitive for generating color variations and themes.',
  },
  {
    round: 10,
    question: 'Difference between RGB and RGBA?',
    difficulty: 'Easy',
    keypoints: [
      'RGB takes 3 channels: Red, Green, Blue (values 0-255)',
      'RGBA adds a 4th channel: Alpha (opacity value from 0.0 transparent to 1.0 opaque)',
      'RGBA changes transparency of the color only WITHOUT affecting child elements',
    ],
    modelAnswer:
      'RGB defines colors using Red, Green, and Blue channels (0–255). RGBA includes a fourth Alpha channel (0.0 to 1.0) defining transparency. Unlike the opacity property, RGBA transparency only affects the specific color, not the child elements inside the container.',
  },
  {
    round: 10,
    question: 'What is background-color vs background-image?',
    difficulty: 'Easy',
    keypoints: [
      'background-color: Fills background with a solid color, hex, or gradient fallback',
      'background-image: Displays one or more images or gradients (linear-gradient / radial-gradient)',
      'Can be layered together (background-color displays while image is loading)',
    ],
    modelAnswer:
      'background-color applies a uniform color fill to an element background. background-image renders an image or CSS gradient over the background area. Both can be combined so the color shows as a fallback while the image is loading.',
  },
  {
    round: 10,
    question: 'What is background-size (cover vs contain)?',
    difficulty: 'Medium',
    keypoints: [
      'cover: Scales image to completely cover container; preserves aspect ratio; some cropping may occur',
      'contain: Scales image to fit completely within container without cropping; preserves aspect ratio; letterboxing may occur',
      'auto: Keeps natural original dimensions',
    ],
    modelAnswer:
      'background-size: cover scales the background image to fill the entire container while maintaining aspect ratio, cropping edges if needed. background-size: contain scales the image so the entire graphic is visible without cropping, potentially leaving unfilled space.',
  },
  {
    round: 10,
    question: 'What is background-position and background-repeat?',
    difficulty: 'Easy',
    keypoints: [
      'background-position: Sets initial position of image (e.g. center, top right, 50% 50%)',
      'background-repeat: Controls tiling (repeat, no-repeat, repeat-x, repeat-y)',
      'Common combination: background-position: center; background-repeat: no-repeat;',
    ],
    modelAnswer:
      'background-position specifies where the background image is placed within its container (e.g., center center). background-repeat dictates whether the image tiles across space (repeat) or renders once (no-repeat).',
  },
  {
    round: 10,
    question: 'How do CSS gradients work (linear vs radial)?',
    difficulty: 'Medium',
    keypoints: [
      'CSS functions generating smooth transitions between two or more colors',
      'linear-gradient: Transitions colors along a straight line (e.g. to right, 45deg)',
      'radial-gradient: Transitions colors outward in a circle or ellipse from a central point',
      'conic-gradient: Transitions colors around a center point (useful for pie charts/color wheels)',
    ],
    modelAnswer:
      'CSS gradients create color transitions directly in the browser. linear-gradient(to right, #6366f1, #a855f7) transitions colors along a straight direction or angle, while radial-gradient(circle, #fff, #000) radiates colors outward from a focal center point.',
  },
  {
    round: 10,
    question: 'What is border-radius and how to make a circle?',
    difficulty: 'Easy',
    keypoints: [
      'Rounds the corners of an element outer border edge',
      'To make a perfect circle: element must have equal width and height (e.g., 100px by 100px) and border-radius: 50%',
      'Can specify individual corners (border-top-left-radius)',
    ],
    modelAnswer:
      'border-radius rounds the corners of an element. To create a perfect circle, ensure the element has equal width and height (e.g., width: 100px; height: 100px;) and set border-radius: 50%;.',
  },
  {
    round: 10,
    question: 'What is box-shadow and text-shadow?',
    difficulty: 'Medium',
    keypoints: [
      'box-shadow: Adds shadow around element frame (offset-x, offset-y, blur-radius, spread-radius, color, inset)',
      'text-shadow: Adds shadow to text glyphs (offset-x, offset-y, blur-radius, color)',
      'box-shadow supports spread and inset; text-shadow does not support spread or inset',
    ],
    modelAnswer:
      'box-shadow adds shadow effects around an element frame using horizontal offset, vertical offset, blur radius, spread radius, and color (e.g., box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);). text-shadow applies shadow directly to text characters.',
  },

  // ==========================================
  // Round 11: Transitions, Transforms & Animations (115-123)
  // ==========================================
  {
    round: 11,
    question: 'What is the transition property in CSS?',
    difficulty: 'Easy',
    keypoints: [
      'Enables smooth, gradual changes of CSS property values over a specified duration',
      'Triggered by state changes (e.g. :hover, :focus, active class toggle in JS)',
      'Shorthand: transition: <property> <duration> <timing-function> <delay>',
    ],
    modelAnswer:
      'The transition property allows CSS values to change smoothly over time instead of changing instantly when a state changes (such as on :hover or class toggle). Shorthand: transition: all 0.3s ease-in-out;.',
  },
  {
    round: 11,
    question: 'What are the four transition sub-properties?',
    difficulty: 'Easy',
    keypoints: [
      '1. transition-property (name of CSS property being animated, e.g. opacity, transform)',
      '2. transition-duration (time transition takes, e.g. 300ms, 0.5s)',
      '3. transition-timing-function (speed curve, e.g. ease, linear, cubic-bezier)',
      '4. transition-delay (waiting time before animation starts, e.g. 100ms)',
    ],
    modelAnswer:
      'The four sub-properties are: 1) transition-property (which property transitions), 2) transition-duration (how long it takes), 3) transition-timing-function (the acceleration curve), and 4) transition-delay (the time to wait before starting).',
  },
  {
    round: 11,
    question: 'What is transition-timing-function (ease, linear, etc.)?',
    difficulty: 'Medium',
    keypoints: [
      'Specifies the speed curve of the transition',
      'ease (slow start, fast middle, slow end; default)',
      'linear (constant speed throughout)',
      'ease-in (slow start, accelerates)',
      'ease-out (fast start, decelerates to stop)',
      'cubic-bezier(n,n,n,n) (custom bezier acceleration curve)',
    ],
    modelAnswer:
      'transition-timing-function defines the mathematical acceleration curve of an animation. linear maintains uniform speed, ease starts slowly and ends slowly, ease-in accelerates, ease-out decelerates, and cubic-bezier() defines custom curves.',
  },
  {
    round: 11,
    question: 'What is the transform property (translate, rotate, scale, skew)?',
    difficulty: 'Medium',
    keypoints: [
      'Applies 2D or 3D visual modifications without affecting document flow',
      'translate(x, y): Moves element along X and Y axes',
      'rotate(deg): Rotates element clockwise around transform-origin',
      'scale(x, y): Resizes element proportionally or along axes',
      'skew(x, y): Distorts element along axes',
      'Does not trigger layout reflow; hardware accelerated on GPU',
    ],
    modelAnswer:
      'The transform property visually manipulates an element in 2D or 3D space without disturbing normal document flow. Functions include translate() to move, rotate() to spin, scale() to resize, and skew() to slant. It is highly performant because it runs on the GPU.',
  },
  {
    round: 11,
    question: 'Difference between transition and animation?',
    difficulty: 'Medium',
    keypoints: [
      'Transition: Requires trigger (e.g. :hover); animates between 2 states (start and end); cannot loop automatically',
      'Animation: Runs automatically on load without triggers; supports multi-step @keyframes; can loop infinitely; provides playback control',
    ],
    modelAnswer:
      'A transition requires an external trigger (like :hover) and simply interpolates between two states (from A to B). An animation uses @keyframes to orchestrate multi-step sequences, can run automatically on page load, and can loop infinitely.',
  },
  {
    round: 11,
    question: 'What is @keyframes rule?',
    difficulty: 'Medium',
    keypoints: [
      'Defines the multi-stage steps and styling checkpoints of a CSS animation',
      'Uses percentages (0%, 50%, 100%) or from / to keywords',
      'Bound to elements using animation-name and animation-duration',
    ],
    modelAnswer:
      'The @keyframes at-rule specifies the animation timeline by defining styles at various percentage intervals (such as 0%, 50%, and 100%). Elements reference the keyframe sequence via the animation-name property.',
  },
  {
    round: 11,
    question: 'What is animation-duration, iteration-count, and timing-function?',
    difficulty: 'Easy',
    keypoints: [
      'animation-duration: Time taken to complete one full cycle (e.g. 2s)',
      'animation-iteration-count: Number of times animation plays (e.g. 3, infinite)',
      'animation-timing-function: Speed curve during each cycle (ease, linear)',
    ],
    modelAnswer:
      'animation-duration sets how long one cycle takes (e.g. 1s). animation-iteration-count sets how many times it replays (e.g. infinite). animation-timing-function sets the pacing curve (e.g. ease-in-out).',
  },
  {
    round: 11,
    question: 'How to create an infinite spinning animation in CSS?',
    difficulty: 'Medium',
    keypoints: [
      '1. Define keyframe: @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }',
      '2. Apply to element: .spinner { animation: spin 1s linear infinite; }',
      'Linear timing prevents pausing at cycle loops',
    ],
    modelAnswer:
      'Create a keyframe rotation: @keyframes spin { to { transform: rotate(360deg); } }. Then apply it to your spinner element: animation: spin 1s linear infinite;. Setting linear ensures continuous, stutter-free rotation.',
  },
  {
    round: 11,
    question: 'How do you optimize CSS animations for 60fps performance (GPU acceleration)?',
    difficulty: 'Hard',
    keypoints: [
      'Only animate transform and opacity (composite-only properties that avoid reflow and repaint)',
      'Avoid animating top, left, width, height, margin, or padding (trigger layout reflow)',
      'Use will-change: transform to hint the browser compositor ahead of time',
      'Use translate3d() or translateZ(0) to force GPU layer creation',
    ],
    modelAnswer:
      'To achieve smooth 60fps animations, only animate transform and opacity, which run directly on the GPU compositor without triggering CPU layout reflows or repaints. Avoid animating width, height, or top/left, and use will-change: transform where appropriate.',
  },

  // ==========================================
  // Round 12: Advanced CSS, Variables & Architecture (124-131)
  // ==========================================
  {
    round: 12,
    question: 'What are CSS Custom Properties (Variables)?',
    difficulty: 'Medium',
    keypoints: [
      'Dynamic entities defined by authors that contain values to be reused throughout stylesheets',
      'Declared with double hyphen prefix: --primary-color: #4f46e5;',
      'Retrieved using the var() function: color: var(--primary-color);',
      'Inherit through the DOM tree and can be updated dynamically via JavaScript or media queries',
    ],
    modelAnswer:
      'CSS Custom Properties (Variables) allow defining reusable values directly in CSS using a double-dash prefix (e.g. --brand-color: #6366f1;). They are accessed via var(--brand-color), obey the cascade and inheritance, and can be dynamically changed in JavaScript.',
  },
  {
    round: 12,
    question: 'Syntax of CSS variables and how to use them?',
    difficulty: 'Easy',
    keypoints: [
      'Declaration on :root for global scope: :root { --main-bg: #f8fafc; }',
      'Usage: background-color: var(--main-bg, #ffffff); (with optional fallback)',
      'Can be overridden locally within specific component scopes or dark mode classes',
    ],
    modelAnswer:
      'Declare globally on :root: :root { --accent: #2563eb; }. Consume in rules: .btn { background: var(--accent, #000); }. You can provide a fallback value after the comma and override variables within sub-selectors.',
  },
  {
    round: 12,
    question: 'What is BEM (Block Element Modifier) methodology?',
    difficulty: 'Medium',
    keypoints: [
      'Popular CSS class naming convention for modular, scalable architectures',
      'Block (.card): Standalone component',
      'Element (.card__title): Sub-part of block connected by double underscore (__)',
      'Modifier (.card--featured): Variant state connected by double hyphen (--)',
      'Eliminates specificity wars and creates predictable, self-documenting code',
    ],
    modelAnswer:
      'BEM stands for Block Element Modifier. It is a naming convention where Block represents a standalone component (.card), Element represents a dependent child (.card__title), and Modifier represents a variation (.card--featured). It prevents specificity conflicts and promotes maintainability.',
  },
  {
    round: 12,
    question: 'What is CSS Reset vs Normalize.css?',
    difficulty: 'Medium',
    keypoints: [
      'CSS Reset (e.g. Eric Meyer Reset): Strips ALL browser default styling (removes all margins, paddings, list bullets, heading sizes)',
      'Normalize.css: Preserves useful browser defaults while fixing cross-browser inconsistencies and bugs',
      'Modern reset: Lightweight custom reset using * { box-sizing: border-box; margin: 0; } and body { line-height: 1.5; }',
    ],
    modelAnswer:
      'A CSS Reset zeroes out all browser default styles completely, requiring you to rebuild basic element styling from scratch. Normalize.css preserves useful default styles (like headings and bullets) while correcting cross-browser inconsistencies.',
  },
  {
    round: 12,
    question: 'What are CSS preprocessors (SASS/SCSS, LESS)?',
    difficulty: 'Medium',
    keypoints: [
      'Scripting languages extending CSS with programming features before compiling to standard CSS',
      'Features: Nesting, mixins, functions, partials, inheritance (@extend)',
      'SCSS uses standard CSS syntax with curly braces',
    ],
    modelAnswer:
      'CSS preprocessors like SASS/SCSS and LESS extend CSS with programming capabilities such as nesting, variables, mixins (reusable code snippets), math operations, and partial imports, which are compiled into standard CSS during build.',
  },
  {
    round: 12,
    question: 'What is Tailwind CSS and utility-first CSS?',
    difficulty: 'Medium',
    keypoints: [
      'Utility-first CSS framework providing low-level utility classes directly in markup',
      'Examples: flex, items-center, justify-between, p-4, bg-white, rounded-xl',
      'Eliminates need to invent custom CSS class names',
      'Compiles only used classes via Just-In-Time (JIT) engine, producing tiny production bundles',
    ],
    modelAnswer:
      'Tailwind CSS is a utility-first framework providing pre-defined utility classes (e.g., flex, p-4, text-center) that you apply directly in HTML. It eliminates arbitrary class naming, enforces consistent design tokens, and purges unused styles for minuscule production bundles.',
  },
  {
    round: 12,
    question: 'What is CSS-in-JS?',
    difficulty: 'Hard',
    keypoints: [
      'Pattern where CSS styles are written directly inside JavaScript/TypeScript files',
      'Libraries: Styled-components, Emotion, Vanilla Extract, StyleX',
      'Provides scoped styles automatically, eliminating global namespace collisions',
      'Allows dynamic styling based directly on component props',
    ],
    modelAnswer:
      'CSS-in-JS is a styling pattern (used in libraries like styled-components or Emotion) where CSS is authored inside JavaScript files. It automatically generates unique class names to scope styles to individual components and allows styling to adapt dynamically based on component props.',
  },
  {
    round: 12,
    question: 'What is Critical CSS and how does it impact page load performance?',
    difficulty: 'Hard',
    keypoints: [
      'Minimum CSS required to render above-the-fold content immediately',
      'Inlined directly into HTML <head> inside a <style> tag',
      'Remaining non-critical CSS is deferred asynchronously',
      'Dramatically improves Largest Contentful Paint (LCP) and First Contentful Paint (FCP)',
    ],
    modelAnswer:
      'Critical CSS is the minimal stylesheet needed to render above-the-fold content that users see immediately upon loading. By inlining Critical CSS into the HTML <head> and deferring the rest, browsers render the initial view without waiting to download external stylesheets, boosting Core Web Vitals.',
  },

  // ==========================================
  // Round 13: Practical Project & Troubleshooting (132-137)
  // ==========================================
  {
    round: 13,
    question: 'Tell me about your CSS project.',
    category: 'Technical',
    difficulty: 'Easy',
    keypoints: [
      'Project architecture and goal (e.g. modern SaaS dashboard or e-commerce storefront)',
      'CSS techniques applied (CSS Grid layout, Flexbox components, CSS custom properties, responsive breakpoints)',
      'Performance and accessibility considerations',
    ],
    modelAnswer:
      'I built a responsive campus placement dashboard and assessment platform. I structured the page layout with a 12-column CSS Grid and used Flexbox for navigation headers and metric card badges. I implemented CSS custom properties for light and dark themes, ensuring full keyboard navigation accessibility and mobile responsiveness down to 320px.',
  },
  {
    round: 13,
    question: 'What challenges did you face in your project?',
    category: 'Technical',
    difficulty: 'Medium',
    keypoints: [
      'Real layout, responsive, or cross-browser bug encountered',
      'Diagnostic technique using Chrome DevTools (layout inspect, computed styles)',
      'Resolution and architectural lesson learned',
    ],
    modelAnswer:
      'A notable challenge was handling horizontal overflow on mobile viewports caused by fixed-width data tables and flex children with long unbroken strings. I diagnosed it using DevTools element inspection, applied overflow-x: auto with custom scrollbar styling, and added min-width: 0 on flex children to permit proper text truncation.',
  },
  {
    round: 13,
    question: 'What was the most difficult layout challenge you faced?',
    category: 'Technical',
    difficulty: 'Medium',
    keypoints: [
      'Specific complex layout requirement (e.g. sticky multi-column sidebar with scrolling main content or responsive masonry card grid)',
      'Why traditional approaches failed (height mismatches or z-index clipping)',
      'Modern CSS solution used (position: sticky with height constraint or CSS Grid auto-fit)',
    ],
    modelAnswer:
      'My toughest layout challenge was implementing a sticky sidebar alongside a scrollable multi-step assessment panel. The sidebar kept collapsing or getting clipped by parent overflow containers. I solved it by removing overflow: hidden on the parent container, setting height: fit-content and top: 1.5rem on the sidebar, and utilizing CSS Grid for clean column separation.',
  },
  {
    round: 13,
    question: 'How did you fix alignment problems?',
    category: 'Technical',
    difficulty: 'Medium',
    keypoints: [
      'Inspect element boundaries and computed box model in DevTools',
      'Replace brittle float or margin hacks with modern Flexbox (align-items: center) and Grid (place-items: center)',
      'Standardize spacing using gap property to eliminate asymmetric margins',
      'Apply * { outline: 1px solid red; } debugging trick to catch invisible overflows',
    ],
    modelAnswer:
      'When fixing alignment problems, I first inspect the element in DevTools to check its box model dimensions and computed margins. I replace brittle float or manual margin hacks with Flexbox align-items: center and justify-content: center. For complex layouts, I enforce a consistent gap property and use * { outline: 1px solid red; } to spot hidden overflows or collapsing margins.',
  },
  {
    round: 13,
    question: 'How did you test your website on mobile?',
    category: 'Technical',
    difficulty: 'Medium',
    keypoints: [
      'Chrome DevTools Device Mode (testing across iPhone, iPad, Galaxy, and custom viewport resizing)',
      'Testing touch interactions, landscape orientation, and device pixel ratio (DPR)',
      'Real physical device testing via local network IP (e.g. http://192.168.x.x:3000)',
      'Checking keyboard appearance, address bar resize (dvh/svh), and font readability',
    ],
    modelAnswer:
      'I test mobile responsiveness on three levels: 1) Chrome DevTools Device Mode to test various screen dimensions and orientations; 2) Throttling network and CPU to simulate real-world mobile performance; and 3) Accessing the dev server directly from physical smartphones over local Wi-Fi to test actual touch ergonomics, keyboard popup behavior, and viewport address bar resizing.',
  },
  {
    round: 13,
    question: 'What improvements would you make to your project?',
    category: 'Technical',
    difficulty: 'Medium',
    keypoints: [
      'Adopting CSS Container Queries (@container) for component-level responsiveness',
      'Implementing Critical CSS extraction and optimizing web font delivery with font-display: swap',
      'Expanding automated accessibility audits using axe-core and Lighthouse',
      'Refactoring repetitive CSS variables into a centralized design token system',
    ],
    modelAnswer:
      'If I had more time, I would incorporate CSS Container Queries (@container) so components adapt to their immediate parent container rather than only the global viewport. I would also automate Critical CSS inlining, implement font-display: swap for Google Fonts to prevent layout shift (CLS), and achieve a perfect 100 Lighthouse accessibility score.',
  },
];

// Export fully mapped questions with stable IDs
export const CSS_MOCK_INTERVIEW_QUESTIONS: CssInterviewQuestion[] = RAW_CSS_QUESTIONS.map(
  (item, index) => {
    const roundMeta = CSS_INTERVIEW_ROUNDS.find((r) => r.round === item.round);
    return {
      id: `css_q_${index + 1}`,
      round: item.round,
      roundTitle: roundMeta ? roundMeta.title : `Round ${item.round}`,
      category: item.category || 'Technical',
      difficulty: item.difficulty,
      question: item.question,
      expectedKeypoints: item.keypoints,
      modelAnswer: item.modelAnswer,
    };
  }
);
