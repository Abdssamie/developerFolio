/* Edit this file to create your personal portfolio */

// To change the global colors of the portfolio, go to the _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename with your file name for a custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // Set to false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration according to your animation
};

// Summary and Greeting Section

const illustration = {
  animated: true // Set to false to use a static SVG
};

const greeting = {
  username: "Abdessamie Elmoubarki",
  title: "Hello everyone, I'm Abdessamie",
  subTitle: emoji(
    "A Backend Developer with a foundation in Chemical Engineering. I specialize in building robust backend systems, and developing business workflows using TypeScript, Python, and C#. I am passionate about leveraging my skills to solve complex industrial challenges and drive innovation. ⚡"
  ),
  resumeLink:
    "https://drive.google.com/file/d/1vdo2UcnreDBu3aG-MzFHEC9Pef0JZYTr/view?usp=sharing", // Replace with an updated CV if necessary
  displayGreeting: true // Set to false to hide this section, default is true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Abdssamie",
  linkedin: "https://www.linkedin.com/in/abdessamaie-el-moubarki-406296310/",
  gmail: "abdessamie.elmoubarki0@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  facebook: "https://www.facebook.com/abdssamie.elmobarki.7",
  medium: "https://medium.com/@abdssamie126",
  // stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social media links, edit src/components/SocialMedia
  display: true // Set to true to display this section, default is true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "BACKEND DEVELOPER LEVERAGING SOFTWARE ENGINEERING TO SOLVE INDUSTRIAL CHALLENGES",
  skills: [
    emoji(
      "⚡ Developing robust and scalable backend systems and APIs."
    ),
    emoji(
      "⚡ Building and automating business workflows with modern technologies."
    ),
    emoji(
      "⚡ Applying my Chemical Engineering background to understand and solve complex industrial problems."
    )
  ],

  softwareSkills: [
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "logos:typescript-icon",
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python",
    },
    {
      skillName: "C#",
      fontAwesomeClassname: "logos:c-sharp",
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js",
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node",
    },
    {
        skillName: "Aspen Plus",
        fontAwesomeClassname: "fas fa-industry",
    },
    {
      skillName: "Process Simulation",
      fontAwesomeClassname: "fas fa-cogs",
    },
  ],
  display: true, // Set to false to hide this section, default is true
};

// Education Section

const educationInfo = {
  display: true, // Set to false to hide this section, default is true
  schools: [
    {
      schoolName: "Moussa Ibn Noussair High School",
      logo: require("./assets/images/high_school.png"),
      subHeader: "Experimental Sciences - Physical Sciences",
      duration: "September 2019 - June 2022",
    },
    {
      schoolName: "National School of Chemistry",
      logo: require("./assets/images/ensck.png"),
      subHeader: "Engineering Degree in Chemical Engineering",
      duration: "September 2022 - July 2027",
      desc: "Specializing in water and energy technologies"
    }
  ]
};

// Your top 3 experiences/technologies mastered

const techStack = {
  viewSkillBars: true, // Set to true to display the Skill Bar section
  experience: [
    {
      Stack: "Backend Development (TypeScript, Python, C#)",
      progressPercentage: "85%",
    },
    {
      Stack: "Business Workflow Automation",
      progressPercentage: "75%",
    },
    {
      Stack: "Chemical Engineering & Process Modeling",
      progressPercentage: "65%",
    },
    {
      Stack: "AI and Machine Learning for Industrial Optimization",
      progressPercentage: "40%",
    }
  ],
};

// Work Experience Section

const workExperiences = {
  display: false, // Set to true to display the workExperiences section
  experience: [
    {
      role: "Software Engineer",
      company: "Facebook",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "June 2018 – Present",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      descBullets: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
      ]
    },
    {
      role: "Front-End Developer",
      company: "Quora",
      companylogo: require("./assets/images/quoraLogo.png"),
      date: "May 2017 – May 2018",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      role: "Software Engineer Intern",
      company: "Airbnb",
      companylogo: require("./assets/images/airbnbLogo.png"),
      date: "Jan 2015 – Sep 2015",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    }
  ]
};

/* Your Open Source section to display your pinned Github projects
To know how to get github key, look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set to true or false to display contact profile via Github, default is true
  display: false // Set to false to hide this section, default is true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "PROJECTS THAT DEMONSTRATE MY EXPERTISE IN ENGINEERING AND AUTOMATION",
  projects: [
    {
      image: require("./assets/images/programmer.svg"), // Use a placeholder for the image
      projectName: "Duramation",
      projectDesc:
        "A modern workflow automation platform that lets you create, manage, and monitor automated workflows without the complexity. Think Zapier meets n8n, but built for developers who want full control.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/abdssamie/duramation"
        }
      ]
    },
    {
      image: require("./assets/images/aqua_plus_plus.png"), // Replace with an appropriate image
      projectName: "AquaPP",
      projectDesc:
        "A cross-platform Industrial IoT Monitoring & Alerting Dashboard that provides real-time visualization of sensor data, threshold-based alerting, and asset health monitoring for manufacturing, smart infrastructure, and environmental monitoring industries.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/Abdssamie/AquaPP"
        }
      ]
    }
  ],
  display: true // Set to false to hide this section, default is true
};

// Achievements Section
// Include certificates, conferences, etc.

const achievementSection = {
  title: emoji("Achievements and Certifications 🏆 "),
  subtitle:
    "Certifications, courses, and recognitions that highlight my expertise in Chemical Engineering and AI/ML.",

  achievementsCards: [
    {
      title: "AIChE Process Safety Certifications",
      subtitle:
        "Obtained several credentials from the American Institute of Chemical Engineers (AIChE) in process safety, covering risk assessment, hazard analysis, and safety best practices.",
      image: require("./assets/images/aiche_logo.png"),
      imageAlt: "AIChE Logo",
      footerLink: [
        {
          name: "View certifications",
          url: "https://drive.google.com/drive/folders/1koaTrAcpL3ivznPT5PoYdY_BMT4ero4L?usp=sharing" // Add the real link if available
        }
      ]
    },
    {
      title: "Machine Learning Specialization by Andrew Ng",
      subtitle:
        "Completed the renowned Machine Learning specialization on Coursera, covering supervised/unsupervised learning, neural networks, and deep learning.",
      image: require("./assets/images/deep_learning.jpeg"),
      imageAlt: "Coursera Logo",
      footerLink: [
        {
          name: "View Supervised Machine Learning certification",
          url: "https://coursera.org/share/151414324a3928f66804842b35ac5407" // Add the real link if available
        },
        {
          name: "View Advanced Learning Algorithms certification",
          url: "https://coursera.org/share/1a1f875be393b1bc595c205eaed9991b" // Add the real link if available
        }
      ]
    }
  ],
  display: true // Set to false to hide this section, default is true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With my love for developing cool things, I enjoy writing and teaching others what I have learned.",
  displayMediumBlogs: "false", // Set to true to display fetched Medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant T-shirt and $200 in Google Cloud credits",
      description:
        "Do you want to win $200 and a Google Assistant T-shirt by creating a Google Assistant action in less than 30 minutes?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why is REACT the best?",
      description:
        "React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set to false to hide this section, default is true
};

// Talks Section

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE SHARING MY LIMITED KNOWLEDGE AND GETTING A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Building Actions for Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set to false to hide this section, default is true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TALKING ABOUT MYSELF AND TECHNOLOGY",

  // Please provide the embedded link to your podcast
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set to false to hide this section, default is true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please provide the embedded link to your podcast
  display: true // Set to false to hide this section, default is true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My inbox is open for all.",
  number: "+212-633810593",
  email_address: "abdessamie.elmoubarki@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", // Replace "twitter" with your Twitter username without @
  display: false // Set to true to display this section, default is false
};

const isHireable = true; // Set to false if you are not looking for a job. isHireable will also be displayed as Open to opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};