export const ABOUT_TEXT = [
  "I’m Adityan Rai, a final-year B.Tech student. I like building products that are useful and easy to navigate.",
  "I work with React, Next.js, Node.js, and Express. Lately I’ve been exploring how to make LLM features more reliable, from validating structured responses to testing them against real resumes.",
  "Outside of these projects, I practice data structures and algorithms, experiment with UI and UX, and look for ways to keep my code easy to maintain.",
];

export const PROJECTS = [
  {
    title: "Resumio",
    description:
      "Compares resumes with job descriptions and suggests improvements. I checked the AI-generated reports for consistency and tested the analysis on 50+ resumes.",
    mainImage: "/resumio-thumbnail.png",
    alt: "Resumio’s PDF upload and job description matcher",
    // Former custom domain https://resumio.adityancodes.me/ no longer resolves.
    live: "https://resumio-vert.vercel.app/",
    github: "https://github.com/Adityan05/resumio",
  },
  {
    title: "Wisp",
    description:
      "Shares files anonymously through temporary access codes. I built automatic expiration and access controls for 150+ uploads.",
    mainImage: "/wisp-thumbnail.png",
    alt: "Wisp’s upload and download interface for temporary file sharing",
    live: "https://wisp-pied.vercel.app/",
    github: "https://github.com/Adityan05/wisp",
  },
  {
    title: "LineChat",
    description:
      "Lets people join private chat rooms with a six-digit code. I deployed the client and server separately and measured 85 ms average message latency in production.",
    mainImage: "/linechat-thumbnail.png",
    alt: "LineChat room with messages from several participants",
    live: "https://linechat-six.vercel.app/",
    github: "https://github.com/Adityan05/linechat",
  },
  {
    title: "Public API Explorer",
    description:
      "A searchable collection of public APIs. Developers can save favorites and test requests directly in the browser without setting up a separate client.",
    mainImage: "/apiexplorer-thumbnail.png",
    alt: "Public API Explorer showing live cryptocurrency, weather, and air quality data",
    live: "https://public-api-explorer.vercel.app/",
    github: "https://github.com/Adityan05/public-api-explorer",
  },
  {
    title: "Open in Brave",
    description:
      "A Chrome extension for Windows that opens links or the current tab in Brave from the right-click menu. It preserves the full URL, including query parameters and video timestamps.",
    mainImage: "/open-in-brave.png",
    alt: "Chrome’s link menu showing Open in Brave below Copy link address",
    install: "https://github.com/Adityan05/open-in-brave#install",
    github: "https://github.com/Adityan05/open-in-brave",
  },
];
