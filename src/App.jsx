import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, useEventQueue, textLine, textWord, commandWord, commandLine, anchorWord 
} from 'crt-terminal';
import './components/terminal-wrapper.css';
import './App.css'
import { 
  bannerText, 
  // bootText,
  initText, 
  backgroundText, 
  skillsText, 
  credsText, 
  projectsText, 
  closingText, 
  sections, 
  resoOptions,
  Wrapper,
} from './components/constants';
import Clock from './components/Clock';
import './components/Clock.css';
import DesktopIcon from './components/DesktopIcon';
import DesktopIconGrid from './components/DesktopIconGrid';
import './components/DesktopIcon.css'

import windowsIcon from './assets/w95_40.ico';
import computerIcon from './assets/w2k-computer.ico';
import networkIcon from './assets/w95_18.ico';
import inboxIcon from './assets/w98_mailbox_world.ico';
import recycleIcon from './assets/w95_32.ico';
import briefcaseIcon from './assets/w98_briefcase.ico';
// import caineIcon from './assets/caineagain.png';
import caineIcon from './assets/8BIT_Caine_Icon_48_x_48_px.png';
// import caineIcon from './assets/Caine_Icon_48_x_48_px.png';
import programIcon from './assets/w95_3-1.png'
import lispIcon from './assets/LS_Icon.png';
import markIcon from './assets/w95_mark.ico';
import copyIcon from './assets/Copy_16x16_4.png';
import pasteIcon from './assets/Paste_16x16_4.png';
import fullIcon from './assets/w95_fullscreen.ico';
import propIcon from './assets/Props_16x16_4.png';
import backgIcon from './assets/w95_background.png';
import fontIcon from './assets/Font2_16x16_4.png';

import {
  AppBar,
  Button,
  Frame,
  Toolbar,
  Window,
  WindowContent,
  WindowHeader,
  Select,
  SelectNative,
  Separator
} from 'react95';

import { ThemeProvider } from 'styled-components';
import original from 'react95/dist/themes/original';

const defaultPrinter = { printerSpeed: 20, charactersPerTick: 5 };
const fastPrinter = { printerSpeed: 7, charactersPerTick: 10 };
const options = resoOptions;

const buildLine = (segments) =>
  textLine({
    words: segments.map((seg) =>
      seg.href
        ? anchorWord({ characters: seg.text, href: seg.href })
        : textWord({ characters: seg.text })
    ),
  });

export default function App() {
  const eventQueue = useEventQueue();
  const { lock, loading, clear, print, focus } = eventQueue.handlers;
  const [index, setIndex] = useState(0);
  const printedInitial = useRef(false);
  const [printerConfig, setPrinterConfig] = useState(defaultPrinter);
  const specialPrinting = useRef(false);
  const pendingFastPrint = useRef(null);

  useEffect(() => {
    if (pendingFastPrint.current) {
      requestAnimationFrame(() => {
        print(pendingFastPrint.current);
        pendingFastPrint.current = null;
      });
    }
  }, [printerConfig]); 

  const showSection = (i) => {
    setIndex(i);
    const sec = sections[i];

    if (i === 5) {
      specialPrinting.current = true;
      setPrinterConfig(fastPrinter);
      pendingFastPrint.current = [...sec.lines.map(buildLine), commandLine({ words: [commandWord({ characters: sec.prompt, prompt: 'LISP>' })] })];
      return;
    }

    print([...sec.lines.map(buildLine), commandLine({ words: [commandWord({ characters: sec.prompt, prompt: 'LISP>' })], }),
  ]);
  };

  React.useEffect(() => {
    if (printedInitial.current) return;
    printedInitial.current = true;
    showSection(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const onCommand = async (command) => {
    const cmd = command.trim().toLowerCase();
    const section = sections[index + 1];
    
    if (cmd === 'y' || cmd === 'yes' || cmd === 'next') {
      if (index < sections.length - 1) {
        const nextIndex = index + 1;
        setIndex(nextIndex);
        
        if (index === 0) {
          print([
            commandLine({ words: [textWord({ characters: `Booting DeveloperPortfolio.exe...`})] }),
          ]);
        } else {
          print([
            commandLine({ words: [textWord({ characters: `Loading training dataset '${section.id}'...`})] }),
          ]);
        }

        loading(true);  
        try {
          await sleep(3000);
        } finally {
          loading(false);
        }   
        await sleep(50);
        clear();   

        showSection(nextIndex); 
        eventQueue.handlers.focus();
      }
      return;
    }

    if (cmd === 'n' || cmd === 'no' || cmd === 'back') {
      if (index > 0) {
        clear();
        const prevIndex = index - 1;
        setIndex(prevIndex);
        showSection(prevIndex);
        eventQueue.handlers.focus();
      }
      return;
    }

    if (cmd === 'start' | cmd === 'home') {
      if (index > 0) {
        clear();
        setIndex(0);
        const prevIndex = index - 1;
        showSection(0);
        eventQueue.handlers.focus();
      }
    }

    if (cmd === 'end') {
      clear();
      setIndex(6);
      const prevIndex = index - 1;
      showSection(6);
      eventQueue.handlers.focus();
    }

    if (/^[0-6]$/.test(cmd)) {
      const num = Number(cmd);
      clear();
      setIndex(num);
      const prevIndex = index - 1;
      showSection(num);
      eventQueue.handlers.focus();
    }
    
    if (cmd === 'test') {
      clear();
      specialPrinting.current = true;
      setPrinterConfig(fastPrinter);
      pendingFastPrint.current = [textLine({words:[textWord({characters: ascii, dataAttribute: 'ascii-art'})]})]
      eventQueue.handlers.focus();
    }

    return;
  };

// Locate the text higlight color css for the crt terminal

  return (
    <ThemeProvider theme={original}>
      <Wrapper className='wrapper'>
        <main className='desktop-area'>
          <DesktopIconGrid>
            <DesktopIcon icon={computerIcon} label="My Computer" />
            <DesktopIcon icon={networkIcon} label="Network Neighborhood" />
            <DesktopIcon icon={inboxIcon} label="Inbox" />
            <DesktopIcon icon={recycleIcon} label="Recycle Bin" />
            <DesktopIcon icon={briefcaseIcon} label="My Briefcase" />
            <DesktopIcon icon={caineIcon} label="CAINE" />
          </DesktopIconGrid>

          <Window className="window" style={{ width: '90vw', height: '90vh' }}>
            <WindowHeader className='window-title'>
              <div className='window-title-left'>
                <img 
                  src={lispIcon} 
                  alt='LS Icon' 
                  style={{height: '22px', marginRight: 6, display: 'inline-block', verticalAlign: 'middle'}}
                />
                <span>Cmd</span>
              </div>
              <Button>
                <span className='close-icon' />
              </Button>
            </WindowHeader>
            <Toolbar>
              <Select 
                defaultValue={1} 
                options={options}           
                width={220}
                readOnly={true}
                style={{fontFamily: 'PerfectDOS'}}
              />
              <Button style={{marginLeft: 12}}>
                <img
                  src={markIcon}
                  alt='Mark'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button>
                <img
                  src={copyIcon}
                  alt='Copy'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button>
                <img
                  src={pasteIcon}
                  alt='Paste'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button style={{marginLeft: 12}}>
                <img
                  src={fullIcon}
                  alt='Fullscreen'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button style={{marginLeft: 12}}>
                <img
                  src={propIcon}
                  alt='Properties'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button>
                <img
                  src={backgIcon}
                  alt='Background'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
              <Button>
                <img
                  src={fontIcon}
                  alt='Font'
                  style={{width: '28px', height: '28px'}}
                />
              </Button>
            </Toolbar>
            <WindowContent className='terminal-window-content'>
              <div className="terminal-isolate">
                <div className="terminal-isolate-inner">
                  <Terminal
                    queue={eventQueue} 
                    printer={{
                      printerSpeed: printerConfig.printerSpeed,
                      charactersPerTick: printerConfig.charactersPerTick,
                    }}     
                    onCommand={onCommand}
                    effects={{
                      scanner: false,
                      pixels: false,
                      screenEffects: false,
                      textEffects: false
                    }}
                    prompt='$: '
                    cursorSymbol='_'
                    loader={{
                      slides:[
                        '█████░░░░░░░░░░░░░░░░░░░█ 20% loaded', 
                        '██████████░░░░░░░░░░░░░░█ 40% loaded', 
                        '██████████████████░░░░░░█ 60% loaded',
                        '██████████████████████░░█ 90% loaded',
                        '█████████████████████████ 100% loaded',
                      ],
                      loaderSpeed: 800
                    }}
                  />
                </div>
              </div>
            </WindowContent>
          </Window>
        </main>

        <AppBar className='app-bar'>
          <Toolbar style={{justifyContent: 'space-between'}}>
            <div style={{position: 'relative', display: 'inline-block'}}>
                <Button style={{
                  fontWeight: 'bold', 
                  fontFamily: 'PerfectDOS',
                  fontSize: '22px',
                  letterSpacing: '-1.5px'                
                }}>
                  <img 
                    src={windowsIcon} 
                    alt='W95 logo' 
                    style={{height: '20px', marginRight: 4}}
                  />
                  Start
                </Button>
            </div>
            <Clock />
          </Toolbar>
        </AppBar>
      </Wrapper>
    </ThemeProvider>
  );
}
