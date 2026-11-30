// Blog posts. Each post's id is used in the URL (/blog/:id).
// Edit these freely — they're written from what's on my portfolio.
const posts = [
  {
    id: 1,
    title: 'What I Learned Shipping a Hackathon App in 48 Hours',
    date: '2026-11-03',
    category: 'Projects',
    readTime: '4 min read',
    excerpt:
      'At the Winthrop University Fintech Hackathon, my team of four built a budgeting app for college students and finished Top 10.',
    content: [
      'In March 2026 I went to the Winthrop University Fintech Hackathon with a team of four. We had one weekend to go from an idea to something that actually worked.',
      'We built a budgeting web app for college students. It tracks expenses, shows your savings in charts, and pulls job postings and scholarships from college databases into one place, so students are not jumping between five different sites.',
      'The biggest lesson was scope. With 48 hours you cannot build everything, so we picked the features a judge could see in a two-minute demo and made those solid first.',
      'I also used Claude in VS Code to prototype and debug quickly. It did not replace understanding the code, but it meant we spent our time on the product instead of being stuck on one bug for an hour.',
      'We finished Top 10, and I left wanting to build more things that people would actually use.',
    ],
  },
  {
    id: 2,
    title: 'Winning 1st Place at the AWS Jam',
    date: '2026-11-08',
    category: 'Cloud',
    readTime: '3 min read',
    excerpt:
      'An AWS Jam is a hands-on cloud challenge event. Here is why it got me working toward my AWS certifications.',
    content: [
      'An AWS Jam is a hands-on event where you solve a series of cloud challenges inside real AWS accounts. Instead of reading about services, you have to get them working.',
      'I took 1st place at the AWS Jam at UNC Charlotte in 2026. More than the result, it showed me how much I like the cloud side of software: wiring services together and figuring out why something is not connecting.',
      'Since then I have been working toward two certifications: AWS Certified Cloud Practitioner and AWS Certified AI Practitioner.',
      'If you are a student and your school hosts a Jam, sign up. It is the fastest way I have found to learn AWS by doing.',
    ],
  },
  {
    id: 3,
    title: 'What the Tapia Conference Taught Me About Building Community',
    date: '2026-11-14',
    category: 'Leadership',
    readTime: '4 min read',
    excerpt:
      'Three days in Atlanta at the ACM Richard Tapia Celebration of Diversity in Computing changed how I think about the club I co-founded.',
    content: [
      'This year I attended the ACM Richard Tapia Celebration of Diversity in Computing in Atlanta with other students from UNC Charlotte.',
      'The conference is named for Dr. Richard Tapia, the Rice University mathematician who was the first in his family to finish college and went on to win the National Medal of Science. He spent his career opening doors for underrepresented students in STEM.',
      'My biggest takeaway: opening doors and keeping the bar high go together. Tapia did not make the field easier to get into. He built paths so more people could rise to its standard.',
      'That is what I want for the Technology Research Club I co-founded at UNC Charlotte: open to every major, and serious about the work.',
      'I also went to talks on AI, research careers, and moving from academia into industry, and I brought a lot of ideas back for growing the club.',
    ],
  },
  {
    id: 4,
    title: 'Learning Android by Building 19 Apps in One Semester',
    date: '2026-11-20',
    category: 'Projects',
    readTime: '3 min read',
    excerpt:
      'My Mobile App Development course has us building 19 Android apps in Java. I am 7 in — here is what has clicked so far.',
    content: [
      'This semester my Android course has us building 19 apps in Java with Android Studio. I am 7 in.',
      'Each app adds something new: multiple screens, taking input through buttons and forms, and passing data from one screen to another.',
      'The part that has helped most is using object-oriented design and Git feature branches on every project. It feels like overkill for a class assignment until you break something and can roll back in ten seconds.',
      'All of my class projects go up on my GitHub as I finish them.',
    ],
  },
  {
    id: 5,
    title: 'Chess Is Basically Debugging',
    date: '2026-11-26',
    category: 'Personal',
    readTime: '3 min read',
    excerpt:
      'Planning moves ahead and learning from every loss feels a lot like fixing code. Plus: a knight’s tour solved with a greedy algorithm.',
    content: [
      'Chess is how I unwind and still think hard. I play rapid, blitz, bullet and puzzles on chess.com.',
      'The longer I play, the more it feels like debugging. You make a move, something goes wrong three moves later, and you have to trace back to find the real mistake. It is rarely the move that looked bad.',
      'It is also where chess and CS meet directly. A knight’s tour visits every square on the board exactly once, and you can solve it with Warnsdorff’s rule: a greedy algorithm that always jumps to the square with the fewest onward moves.',
      'Outside of chess, the gym keeps me disciplined, and I am building a Roblox game on the side to learn Lua and game design one feature at a time.',
    ],
  },
]

export default posts
