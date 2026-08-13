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
  Wrapper
} from './components/constants';

import {
  Button,
  Frame,
  Toolbar,
  Window,
  WindowContent,
  WindowHeader,
} from 'react95';

import { ThemeProvider } from 'styled-components';
import original from 'react95/dist/themes/original';
// import 'react95/dist/react95.css';

const defaultPrinter = { printerSpeed: 20, charactersPerTick: 5 };
const fastPrinter = { printerSpeed: 7, charactersPerTick: 10 };

const buildLine = (segments) =>
  textLine({
    words: segments.map((seg) =>
      seg.href
        ? anchorWord({ characters: seg.text, href: seg.href })
        : textWord({ characters: seg.text })
    ),
  });

function shouldForwardProp(propName) {
  // keep standard DOM props, but block library-specific props
  if (blockedProps.has(propName)) return false;
  return isPropValid(propName);
}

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
      pendingFastPrint.current = [...sec.lines.map(buildLine), commandLine({ words: [commandWord({ characters: sec.prompt, prompt: '>' })] })];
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
      <Wrapper>
        <Window className="window" style={{ width: '90vw', height: '90vh' }}>
          <WindowHeader className='window-title'>
            <span>Cmd</span>
            <Button>
              <span className='close-icon' />
            </Button>
          </WindowHeader>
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
      </Wrapper>
    </ThemeProvider>
  );
}
