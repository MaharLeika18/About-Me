import ContentContainer from "./components/ContentContainer.jsx";
import EducationContainer from "./components/EducationContainer";
import ProjectContainer from "./components/ProjectContainer";
import CredentialsContainer from "./components/CredentialsContainer";
import SkillsContainer from "./components/SkillsContainer";
import BrainIcon from "./assets/brain.svg?react";
import CalculatorIcon from "./assets/calculator.svg?react";
import SpeechIcon from "./assets/speech.svg?react";
import "./App.css";

function App() {
  return (
    <>
      <h1 className="site-header">My Portfolio</h1>

      <section className="intro-section">
        <div className="intro-text">
          <p className="intro">My name is Louezethe Ian Ilicir N. Saldua</p>
          <p className="intro-small">…but most people call me 'Loue'</p>
          <p className="text">
            I'm a computer science student in the University of Perpetual Help System DALTA - Molino. I'm someone who loves
            music, games, and computers - more specifically, what's in them.
          </p>
        </div>
        <div className="intro-image">
          <img
            id="picture" 
            src="src/assets/LOUE MUGSHOT.png"
            alt="A portrait of me wearing my school uniform"
          />
        </div>
      </section>

      <ContentContainer title="Background">
        <p className="text">
          My journey has taken me from the vibrant streets of Quezon City, where I was born, to various places across the country before finding a home in San Carlos City, Negros Occidental. Raised by my grandparents, I spent the most of my life in that quaint and quiet city before moving to Cavite to pursue higher education. But if there's anything that I would say influenced my character the most, it would be the internet. I practically grew up on online content, particularly from the western world. It was what led to me being so fluent in English and pop culture.
        </p>
        <br></br>
      </ContentContainer>

      <ContentContainer title="Education" className="special-text">
        <EducationContainer
          years="2011-2017"
          school="Tandang Sora Elementary School (TSES)"
          description="I attended elementary at Tandang Sora Elementary School in my hometown San Carlos City, Negros Occidental. It was there that my proficiency for science and math were discovered and cultivated. I started participating in various competitions, most notable the MMC or the Metrobank-MTAP-DepEd Math Challenge."
        />
        <EducationContainer
          years="2017-2021"
          course="Science, Technology, and Engineering (STE) Track"
          school="Julio Ledesma National High School (JLNHS)"
          description="I attended junior high school at Julio Ledesma National High School. It was then that I decided to continue to pursue science and mathematics by choosing the STE strand. This also led to me learning about the inner workings of computers and the internet."
        />
        <EducationContainer
          years="2021-2024"
          course="STEM Strand · BS Computer Science with specialization in Data Science"
          school="University of Perpetual Help System DALTA - Molino"
          description="After completing junior high, I relocated to Cavite to live with relatives and pursue higher education. I am currently enrolled at UPHSD, where I completed my senior high school education and am now pursuing a college degree. I chose to attend this school on the recommendation of some relatives and some other relevant factors."
        />
        <EducationContainer
          years="2023-Now"
          course="Bachelor of Science in Computer Science with specialization in Data Science"
          school="University of Perpetual Help System DALTA - Molino"
          description="And we've caught up to the present where I am currently in the fourth year of a Computer Science course. It felt like the natural course for me to take given my skillset and interests while also giving me a variety of options in terms of potential career paths."
        />
      </ContentContainer>

      <ContentContainer title="Projects I've Worked On">
        <div className="project-grid">
          <ProjectContainer
            title="PagePal"
            description="PagePal is a browser extension that changes the color of text on the user's browser into to a smooth gradient of two colors to help the eye in following the lines of words while reading."
            stack={["JavaScript", "Python"]}
            link=""
          />
          <ProjectContainer
            title="CineArchive"
            description="CineArchive is a web-based personal movie database with a logging system that helps the user track the movies they have finished and the movies they want to watch."
            stack={["HTML & CSS", "Python", "JavaScript", "MySQL"]}
            link="https://github.com/MaharLeika18/CineArchive"
          />
          <ProjectContainer
            title="A.R.P.S."
            description="A.R.P.S. stands for Advances Rock Paper Scissors and is exactly what it's name suggests. It takes the well-known rock paper scissors game and adds seventeen additional objects each with their own win, loss, and tie conditions."
            stack={["HTML & CSS", "Python", "JavaScript", "MySQL"]}
            link="https://github.com/Alexander040105/arps-godot"
          />
          <ProjectContainer
            title="CounciLog"
            description="CounciLog is a task and document management system that manages the user's projects. It helps teams to efficiently plan and assign individual tasks and schedule them accordingly."
            stack={["Flask", "Firebase", "Google Calendar API"]}
            link="https://github.com/MaharLeika18/Task-and-Document-Manager/tree/fullstack-vibed5.1"
          />
          <ProjectContainer
            title="Auto-ComPAnIon"
            description="Auto-ComPAnIon is an auto supply shop inventory system that tracks inventory flow, stock levels, sales, purchase orders, and stores individual item information. It uses a predictive AI module to calculate various business metrics such as ROI, CGAR, and product reoder points."
            stack={["Java", "Python", "MySQL"]}
            link="https://github.com/MaharLeika18/Auto-ComPAnIon/tree/main"
          />
          <ProjectContainer
            title="SenyaSabi"
            description="SenyaSabi is an interactive learning app powered by computer vision that teaches Filipino Sign Language. It uses the user's camera to predict the sign they are trying to make and evaluates their accuracy."
            stack={["Java", "Python", "MySQL", "Mediapipe", "Tensorflow", "Tkinter"]}
            link="https://github.com/Richalene/Senyasabi_V1"
          />
          <ProjectContainer
            title="BTC vs SPX: Does Crypto Lead the Market?"
            description="An analysis on the transactional data of BTC and SPX stocks and whether or not cryptocurrency values have any bearing on the stock market."
            stack={["Python", "Jupyter Notebooks"]}
            link="https://github.com/MaharLeika18/DataViz_Activities/blob/main/Final%20Project/app.py"
          />
          <ProjectContainer
            title="Weather-Sales Cluster Analysis Dashboard"
            description="A dashboard that performs cluster analysis on sample sales data and visualizes the weather and sales data. Interactive slicers allow for filtering of categorical data to better investigate the relationship between weather conditions and product sales."
            stack={["Python", "Jupyter Notebooks", "PowerBI"]}
            link="https://cdn.discordapp.com/attachments/1217710283275894836/1534110370354954250/image.png?ex=6a72ef1e&is=6a719d9e&hm=c6db1305d52680292864c4f7fe329883ecc2fcb9d190053c7dda32a187316162"
          />
          <ProjectContainer
            title="Simple Moving Average on Sales Data"
            description="A project exploring the use of the Simple Moving Average on sample sales data and creating visualizations using it."
            stack={["Python", "Jupyter Notebooks"]}
            link="https://github.com/MaharLeika18/DataViz_Activities/blob/main/Lesson%205/DV_Act5_V1.ipynb"
          />
          <ProjectContainer
            title="JuanMart Analytics Dashboard"
            description="An interactive dashboard on sample sales data visualizing the regional, time-series, and categorical data."
            stack={["PowerBI", "Python"]}
            link="https://cdn.discordapp.com/attachments/1443950962518528040/1531529752781914314/image.png?ex=6a72c63b&is=6a7174bb&hm=8cb33126736df983ce262f6999662945f416446872e4c897335a4f81fb9d0e38"
          />
          <ProjectContainer
            title="Cluster Analysis on Customer Data"
            description="Data analysis on retail data with comprehensive customer and sales information aiming to determine if seasonal factors affect the sales of specific items."
            stack={["Python", "Jupyter Notebooks"]}
            link="https://github.com/MaharLeika18/Data-Mining---Python/blob/main/Final_Exam/ClusterAnalysis.ipynb"
          />
          <ProjectContainer
            title="Basket Analysis on Sales Data"
            description="A file that uses Python Apriori Association to determine products that are frequesntly bought together using sample sales data."
            stack={["Python", "Jupyter Notebooks"]}
            link="https://github.com/MaharLeika18/Data-Mining---Python/blob/main/Finals_Act/Association.ipynb"
          />
        </div>
      </ContentContainer>

      <ContentContainer title="Skills and Competencies">
        <SkillsContainer
          skills={[
            {
              icon: <CalculatorIcon/>,
              title: "Mathematical Skills",
              description:
                "From first grade of elementary to tenth grade of junior high, I had been the consistent champion in the division level Metrobank Math Competitions. These experiences helped develop the basic skills that will be necessary for future work my field.",
            },
            {
              icon: <BrainIcon />,
              title: "Critical Thinking",
              description:
                "The academic challenges I encountered necessitated the acquisition of critical thinking skills. Today, these skills continue to play a vital role in addressing the diverse problem-solving tasks required in my field.",
            },
            {
              icon: <SpeechIcon />,
              title: "Communication & Collaboration",
              description:
                "A vast majority of my competitive academic experiences involved working with a partner or in groups. As such, I am well aware of the importance of clear communication in fostering efficiency and collaboration.",
            },
          ]}
        />
      </ContentContainer>

      <ContentContainer title="Credentials & Experience">
        <CredentialsContainer
          credentials={[
            {
              name: "BS Computer Science with specialization in Data Science",
              year: "Ongoing"
            },
            {
              name: "IC3 Digital Literacy Certification GS6 Level 1",
              issuer: "Certiport, a Pearson VUE business",
              year: "2024",
              link: "https://www.credly.com/badges/7cc39191-d357-4f7e-bf3f-b0b2ef856471/public_url"
            },
            {
              name: "Information Technology Specialist in Python",
              issuer: "Certiport, a Pearson VUE business",
              year: "2024",
              link: "/Python_Cert.pdf"
            },
            {
              name: "ITlympics - Database Systems",
              year: "2025"
            },
            {
              name: "Mission: LearnPossible - AI Hackathon",
              year: "2025"
            },
            {
              name: "Introduction to Cybersecurity",
              issuer: "Cisco",
              year: "2025",
              link: "https://www.credly.com/badges/6cd5746e-f42a-4f40-a032-b054ff0a5e8c/public_url"
            },
            {
              name: "Linux Essentials",
              issuer: "Cisco",
              year: "2025",
              link: "https://www.credly.com/badges/a757655f-2940-4f13-851f-5f98c07ff468/public_url"
            },
            {
              name: "Operating Systems Basics",
              issuer: "Cisco",
              year: "2025",
              link: "https://www.credly.com/badges/b5908ce6-c3e9-4a24-86bc-1cb9882001c6/public_url"
            },
            {
              name: "Information Technology Specialist in Artificial Intelligence",
              issuer: "Certiport, a Pearson VUE business",
              year: "2026",
              link: "/AI_Cert.pdf"
            }
          ]}
        />
      </ContentContainer>

      <ContentContainer title="Career Goals">
        <br></br>
        <p className="text">
          Pursuing computer science in UPHSD has opened a lot of future opportunities for me to
          take in the near future. Even though my current course specializes in data science, I am
          not strictly limited to this. The knowledge I gain here about programming and algorithms
          and so on can still be utilized in other tech related fields such as software
          development, web development, cybersecurity, and many more.
        </p>
        <p className="text">
          I've found that I am most comfortable at working in the backend, particularly with databasing technologies. In fact, majority of the work I have contributed in the projects I was a part of were in the backend and source code. I am usually the one designing the database schema and other data-related tasks such as data processing. But I have also found a penchant for system analysis and troubleshooting issues. 
        </p>
        <br></br>
      </ContentContainer>

      <footer className="footer">
        <div className="footer__inner">
          <span className="footer__label">Reach me at:</span>

          <div className="footer__links">
            <a
              className="footer__link"
              href="https://www.linkedin.com/in/louezethe-saldua-3644902a9/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <svg className="footer__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="M7.5 10v6.5M7.5 7.2v.01M11.5 16.5V10M11.5 12.8c0-1.6 1-2.8 2.5-2.8s2.5 1.1 2.5 2.7v3.8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              className="footer__link"
              href="https://github.com/MaharLeika18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <svg className="footer__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .3.3.6.9.6 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span>GitHub</span>
            </a>

            <a 
              className="footer__link" 
              href="mailto:louezethesaldua@gmail.com" 
              aria-label="Send an email"
            >
              <svg className="footer__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="m3.5 6 8.5 6.5L20.5 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}


export default App



// Brain by pojok_icon from <a href="https://thenounproject.com/browse/icons/term/brain/" target="_blank" title="Brain Icons">Noun Project</a> (CC BY 3.0)
// budget by Komkrit Noenpoempisut from <a href="https://thenounproject.com/browse/icons/term/budget/" target="_blank" title="budget Icons">Noun Project</a> (CC BY 3.0)
// Speech Bubble by Focus from <a href="https://thenounproject.com/browse/icons/term/speech-bubble/" target="_blank" title="Speech Bubble Icons">Noun Project</a> (CC BY 3.0)