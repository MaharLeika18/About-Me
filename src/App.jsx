import './styles/library-overrides.css';

import { 
  Wrapper,
  options
} from './scripts/constants';

import { useTerminalNavigation } from './scripts/useTerminal.js';

import Clock from './components/Clock/Clock.jsx';
import './components/Clock/Clock.css';
import DesktopIconGrid from './components/DesktopIconGrid/DesktopIconGrid.jsx';
import './components/DesktopIcon/DesktopIcon.css'

import computerIcon from './assets/icons/w2k-computer.ico';
import networkIcon from './assets/icons/w95_18.ico';
import inboxIcon from './assets/icons/w98_mailbox_world.ico';
import recycleIcon from './assets/icons/w95_32.ico';
import briefcaseIcon from './assets/icons/w98_briefcase.ico';
import caineIcon from './assets/images/8BIT_Caine_Icon_48_x_48_px.png';

// import programIcon from './assets/images/w95_3-1.png'
import lispIcon from './assets/images/LS_Icon.png';
import markIcon from './assets/icons/w95_mark.ico';
import copyIcon from './assets/images/Copy_16x16_4.png';
import pasteIcon from './assets/images/Paste_16x16_4.png';
import fullIcon from './assets/icons/w95_fullscreen.ico';
import propIcon from './assets/images/Props_16x16_4.png';
import backgIcon from './assets/images/w95_background.png';
import fontIcon from './assets/images/Font2_16x16_4.png';

import { 
  Terminal, useEventQueue
} from 'crt-terminal';

import {
  AppBar,
  Button,
  Toolbar,
  Window,
  WindowContent,
  WindowHeader,
  Select,
} from 'react95';

import { ThemeProvider } from 'styled-components';
import original from 'react95/dist/themes/original';

export default function App() {
  const eventQueue = useEventQueue();
  const { index, printerConfig, onCommand } = useTerminalNavigation(eventQueue);

  return (
    <ThemeProvider theme={original}>
      <Wrapper className='wrapper'>
        <main className='desktop-area'>
          <DesktopIconGrid
            icons={[
              {id:"my-computer", icon: computerIcon, label:"My Computer"},
              {id:"network", icon: networkIcon, label:"Network Neighborhood"},
              {id:"inbox", icon: inboxIcon, label:"Inbox"},
              {id:"recycle-bin", icon: recycleIcon, label:"Recycle Bin"},
              {id:"briefcase", icon: briefcaseIcon, label:"My Briefcase"},
              {id:"caine", icon: caineIcon, label:"CAINE"},
            ]} 
          />

          <Window className="window">
            <WindowHeader className='window-title'>
              <div className='window-title-left'>
                <img className='lisp-icon' src={lispIcon} alt='Icon of the initials LS' />
                <span>Cmd</span>
              </div>
              <Button className='window-close'>
                <span className='close-icon' />
              </Button>
            </WindowHeader>
            <Toolbar>
              <Select 
                defaultValue={1} 
                options={options}           
                width={220}
                readOnly={true}
                style={{fontWeight: 500, fontFamily: 'PerfectDOS'}}
              />
              <Button className='with-gap'>
                <img src={markIcon} alt='Mark'/>
              </Button>
              <Button>
                <img src={copyIcon} alt='Copy'/>
              </Button>
              <Button>
                <img src={pasteIcon} alt='Paste'/>
              </Button>
              <Button className='with-gap'>
                <img src={fullIcon} alt='Fullscreen'
                />
              </Button>
              <Button className='with-gap'>
                <img src={propIcon} alt='Properties' />
              </Button>
              <Button>
                <img src={backgIcon} alt='Background'/>
              </Button>
              <Button>
                <img src={fontIcon} alt='Font' />
              </Button>
            </Toolbar>
            <WindowContent className='terminal-window-content'>
              <div className="terminal-isolate">
                <div className="terminal-isolate-inner">
                  <Terminal 
                    className="crt-terminal"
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
                    src={'src/assets/icons/w95_40.ico'} 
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
