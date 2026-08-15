import { textLine, textWord } from "crt-terminal";

const t = (text) => ({ text });
const a = (text, href) => ({ text, href });

import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100vw;
  height: 100vh;
  padding: 0;               /* remove fixed padding so 90% is truly 90% of the viewport */
  margin: 0;
  box-sizing: border-box;
  background: ${({ theme }) => theme.desktopBackground};

  display: flex;
  align-items: center;
  justify-content: center;

  .window-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .close-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    margin-left: -1px;
    margin-top: -1px;
    transform: rotateZ(45deg);
    position: relative;
    &:before,
    &:after {
      content: '';
      position: absolute;
      background: ${({ theme }) => theme.materialText};
    }
    &:before {
      height: 100%;
      width: 3px;
      left: 50%;
      transform: translateX(-50%);
    }
    &:after {
      height: 3px;
      width: 100%;
      left: 0px;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  .window {
    width: 90vw;
    height: 90vh;
    max-width: 90vw;
    max-height: 90vh;
  }

  .footer {
    display: block;
    margin: 0.25rem;
    height: 31px;
    line-height: 31px;
    padding-left: 0.25rem;
  }
`;

export const resoOptions = [
  'Auto',
  '4 x  6',
  '5 x 12',
  '6 x  8',
  '6 x 12',
  '7 x  12'
].map((label, index) => ({ value: index + 1, label }));

export const bannerText = `
;===============================================================================
;  DEVELOPER PORTFOLIO MODEL
;-------------------------------------------------------------------------------
;  PROGRAM  : DeveloperPortfolio.lisp
;  AUTHOR   : Louezethe Ian Ilicir N. Saldua
;  VERSION  : 5.7
;
;  PURPOSE
;  -------
;  This program constructs a developer profile by training a model on a
;  collection of personal, technical, academic, and professional datasets.
;
;  After training is complete, the program evaluates the resulting model
;  and generates a collection of projects representing the developer's
;  technical work and experience.
;
;  DATASETS
;  --------
;  [01] BACKGROUND
;  [02] SKILLS
;  [03] CREDENTIALS
;
;  OUTPUT
;  ------
;  GENERATED PROJECT PORTFOLIO
;
;===============================================================================

@ECHO OFF
REM INITIALIZING DEVELOPER MODEL...
REM CHECKING TRAINING DATASETS...

MODEL STATUS......................[UNTRAINED]
DATASETS AVAILABLE................[3]
INFERENCE ENGINE..................[READY]
OUTPUT BUFFER.....................[EMPTY]
`;

export const initText = `
;-------------------------------------------------------------------------------
;  INITIALIZATION COMPLETE
;-------------------------------------------------------------------------------
;
;  Training sequence initialized.
;  The following datasets will be provided to the model sequentially.
;
;  NAVIGATION
;  ----------
;  Y, YES, NEXT        Continue to next step
;  N, NO, BACK         Go back to previous step 
;  0 - 6               Jump to selected step
;
;  PROGRAM CONTROL
;  ---------------
;  START               Restart DeveloperPortfolio.lisp
;  END                 Execute developer model inference immediately
;  
;-------------------------------------------------------------------------------

TRAINING DATASETS............... 0/3
MODEL STATUS.................... UNTRAINED
`;

// Build a container for profile picture; either onHover popup or printed image

export const backgroundText = `
;-------------------------------------------------------------------------------
;  DATASET [01/03] : BACKGROUND
;-------------------------------------------------------------------------------
;
;  This dataset contains information used to establish the identity and
;  personal context of the developer.
;
;  
;  NAME............................Louezethe Ian Ilicir N. Saldua
;  PREFERRED NAME..................Loue
;  FIELD...........................Computer Science
;  SPECIALIZATION..................Data Science
;  INSTITUTION.....................University of Perpetual Help System DALTA
;  CURRENT LOCATION................Cavite
;  
;  INTEREST PROFILE
;  ----------------
;  Computer Science
;  Technology
;  Internet Culture
;  Western Online Pop Culture
;  Weird / Nerdy Things
;  
;-------------------------------------------------------------------------------
;  BACKGROUND DATASET LOADED
;-------------------------------------------------------------------------------
`;

export const skillsText = `
;-------------------------------------------------------------------------------
;  DATASET [02/03] : SKILLS
;-------------------------------------------------------------------------------
;
;  This dataset contains the developer's technical capabilities.
;
;  SKILL GROUPS:
;  ----------------
;  
;  [L] PROGRAMMING LANGUAGES
;      Python
;      Java
;      C
;      C++
;      JavaScript
;      Assembly x86
;  
;  [W] WEB TECHNOLOGIES
;      HTML
;      CSS
;      React
;  
;  [D] DATABASE SYSTEMS
;      MySQL
;      MariaDB
;      MongoDB
;      NoSQL
;  
;  [T] DEVELOPMENT TOOLS
;      Git
;      bash
;      XAMPP
;  
;  [A] ANALYSIS / DATA SCIENCE
;      RapidMiner
;      Power BI
;      Jupyter Notebooks
;  
;-------------------------------------------------------------------------------
;  SKILL VECTOR GENERATED
;-------------------------------------------------------------------------------

LANGUAGE_VECTOR................ [OK]
WEB_VECTOR..................... [OK]
DATABASE_VECTOR................ [OK]
TOOL_VECTOR.................... [OK]
DATA_VECTOR.................... [OK]
`;

export const credsText = [
  [{ text: `
;-------------------------------------------------------------------------------
;  DATASET [03/03] : CREDENTIALS
;-------------------------------------------------------------------------------
;  
;  This dataset contains verified academic achievements, certifications,
;  competitions, workshops, and other professional experiences.
;
;  [ACADEMIC]
;  BS Computer Science
;  Specialization: Data Science
;  STATUS.........................VERIFIED
;
;  [CERT]
;  IC3 Digital Literacy Certification GS6 Level 1
;  STATUS.........................VERIFIED`}],
  [{ text: ';  DIGITAL BADGE..................'}, { text: '[VIEW]', href: 'https://www.credly.com/badges/7cc39191-d357-4f7e-bf3f-b0b2ef856471/public_url'}],
  [{ text: `;
;  [CERT]
;  Information Technology Specialist in Python
;  STATUS........................ VERIFIED`}],
  [{ text: ';  DIGITAL BADGE..................'}, { text: '[VIEW]', href: 'https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=471&cvid=Z8IegRbS7LsmYh7jg5bOYA=='}],
  [{ text: `;
;  [CERT]
;  Information Technology Specialist in Artificial Intelligence
;  STATUS........................ VERIFIED`}],
  [{ text: ';  DIGITAL BADGE..................'}, { text: '[VIEW]', href: 'https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=476&cvid=XN0/TOomI8+cSGnFzPrH9Q=='}],
  [{ text: `;  
;  [COMPETITION]
;  Metrobank-MTAP-DepEd Math Challenge
;  STATUS........................ RECORDED
;  
;  [COMPETITION]
;  ITOlympics - Database Systems
;  STATUS........................ RECORDED
;  
;  [HACKATHON]
;  Mission: LearnPossible - AI Hackathon
;  STATUS........................ RECORDED
;  
;-------------------------------------------------------------------------------
;  CREDENTIAL VERIFICATION COMPLETE
;-------------------------------------------------------------------------------
`}],
];

export const projectsText = [
  [{ text: `
;===============================================================================
;  INFERENCE ENGINE
;===============================================================================
;
;  The developer model has completed training.
;
;  The program will now evaluate the learned developer profile and generate
;  a collection of projects representative of the developer's work.
;
;===============================================================================

;===============================================================================
;  PROJECT RECORD [01]
;===============================================================================
;  
;  NAME........................ SenyaSabi
;  TYPE........................ COMPUTER VISION | INTERACTIVE LEARNING
;  
;  DESCRIPTION
;  -----------
;  Interactive Filipino Sign Language learning application using computer vision
;  to recognize signs and evaluate signing accuracy.
;  `}],
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/Richalene/Senyasabi_V1'}],
  [{ text: `;  STATUS...................... ONGOING
;  
;===============================================================================


;===============================================================================
;  PROJECT RECORD [02]
;===============================================================================
;  
;  NAME........................ Auto-ComPAnIon
;  TYPE........................ INVENTORY MANAGEMENT | BUSINESS INTELLIGENCE
;  
;  DESCRIPTION
;  -----------
;  Inventory management platform for automotive supplies featuring predictive 
;  analytics for inventory flow, ROI, CAGR, and sales forecasting.
;  `}],
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/MaharLeika18/Auto-ComPAnIon/tree/main'}],
  [{ text: `;  STATUS...................... COMPLETE
;  
;===============================================================================


;===============================================================================
;  PROJECT RECORD [03]
;===============================================================================
;  
;  NAME........................ CounciLog
;  TYPE........................ PROJECT MANAGEMENT | WORKFLOW OPTIMIZATION
;  
;  DESCRIPTION
;  -----------
;  Team collaboration platform for managing documents, assigning work, 
;  scheduling tasks, and tracking project progress.
;  `}],
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/MaharLeika18/Task-and-Document-Manager/tree/fullstack-vibed5.1'}],
  [{ text: `;  STATUS...................... COMPLETE
;  
;===============================================================================


;===============================================================================
;  PROJECT RECORD [03]
;===============================================================================
;  
;  NAME........................ CineArchive
;  TYPE........................ MEDIA COLLECTION MANAGEMENT | LOCAL DATABASE
;  
;  DESCRIPTION
;  -----------
;  Personal movie database with watch history, watchlist management, and user 
;  logging capabilities.
;  `}],
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/MaharLeika18/CineArchive'}],
  [{ text: `;  STATUS...................... COMPLETE
;  
;===============================================================================


;===============================================================================
;  PROJECT RECORD [05]
;===============================================================================
;  
;  NAME........................ PagePal
;  TYPE........................ BROWSER EXTENSION | READING ASSISTANCE
;  
;  DESCRIPTION
;  -----------
;  Reading accessibility extension that applies a smooth two-color gradient to 
;  text, helping readers maintain visual line tracking.
;  `}],
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/MaharLeika18/'}],
  [{ text: `;  STATUS...................... COMPLETE
;  
;===============================================================================


;===============================================================================
;  PROJECT RECORD [06]
;===============================================================================
;  
;  NAME........................ A.R.P.S.
;  TYPE........................ GAME DEVELOPMENT | INTERACTIVE STRATEGY GAME
;  
;  DESCRIPTION
;  -----------
;  Expanded implementation of Rock Paper Scissors featuring seventeen additional
;  objects with unique win, loss, and tie relationships.
;  `}], 
  [{ text: ';  REPOSITORY.................. '}, { text: '[VIEW REPOSITORY]', href: 'https://github.com/Alexander040105/arps-godot'}],
  [{ text: `;  STATUS...................... COMPLETE
;  
;===============================================================================
`}],
];

export const closingText = [
  [{ text: `
;-------------------------------------------------------------------------------
;  MODEL OUTPUT
;-------------------------------------------------------------------------------
;
;  Name...............Louezethe Ian Ilicir N. Saldua
;  Status.............Available for opportunities
;  Confidence.........99.57%
;
`}],
  [{ text: ';  Repository.........'}, { text: 'github.com/MaharLeika18', href: 'https://github.com/MaharLeika18'}],
  [{ text: ';  Professional.......'}, { text: 'linkedin.com/in/louezethe-saldua-3644902a9/', href: 'https://www.linkedin.com/in/louezethe-saldua-3644902a9/'}],
  [{ text: ';  Communication......'}, { text: 'louezethesaldua@gmail.com', href: 'mailto:louezethesaldua@gmail.com'}],
  [{ text: `;===============================================================================
;  END OF PROGRAM
;===============================================================================`}],
];

export const sections = [
  {
    id: 'BootUp',
    lines: [[{ text: bannerText }]],
    prompt: ' Initialize developer model training sequence? Y/N',
  },
  {
    id: 'Initialization',
    lines: [[{ text: initText }]],
    prompt: ' Feed training dataset [1/3] "Background" into developer model? Y/N',
  },
  {
    id: 'Background',
    lines: [[{ text: backgroundText }]],
    prompt: ' Background dataset loaded successfully.\n\nFeed training dataset [2/3] "Skills" into developer model? Y/N',
  },
  {
    id: 'Skills',
    lines: [[{ text: skillsText }]],
    prompt: ' Skills dataset loaded successfully.\n\nFeed training dataset [3/3] "Credentials" into developer model? Y/N',
  },
  {
    id: 'Credentials',
    lines: credsText,
    prompt: ' Credentials dataset loaded successfully.\n\nGenerate project portfolio from trained developer model? Y/N',
  },
  {
    id: 'Projects',
    lines: projectsText,
    prompt: ' Inference complete. Perform training cleanup and metadata analysis? Y/N',
  },
  {
    id: 'Conclusion',
    lines: closingText,
    prompt: ' End of program reached. Terminating DeveloperPortfolio.lisp'
  }
];

