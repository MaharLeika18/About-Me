import { useState, useRef, useEffect } from 'react';
import { sections, defaultPrinter, fastPrinter } from './constants.js';
import { buildLine } from './printerHelpers.js';
import { commandLine, commandWord, textLine, textWord } from 'crt-terminal';

export function useTerminalNavigation(eventQueue) {
    const { lock, loading, clear, print, focus } = eventQueue.handlers;

    const [index, setIndex] = useState(0);
    const [printerConfig, setPrinterConfig] = useState(defaultPrinter);
    const printedInitial = useRef(false);
    const specialPrinting = useRef(false);
    const pendingFastPrint = useRef(null);

    const showSection = (i) => {
        setIndex(i);
        const sec = sections[i];

        if (i === 5) {
            specialPrinting.current = true;
            setPrinterConfig(fastPrinter);

            const linesToPrint = [
                ...sec.lines.map(buildLine),
                commandLine({ words: [commandWord({ characters: sec.prompt, prompt: 'LISP>' })] }),
            ];

            requestAnimationFrame(() => {
                print(linesToPrint);
            });
            return;
        }

        print([
            ...sec.lines.map(buildLine),
            commandLine({ words: [commandWord({ characters: sec.prompt, prompt: 'LISP>' })] }),
        ]);
    };

    useEffect(() => {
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
                print([commandLine({ words: [textWord({ characters: `Booting DeveloperPortfolio.exe...` })] })]);
            } else {
                print([commandLine({ words: [textWord({ characters: `Loading training dataset '${section.id}'...` })] })]);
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
            focus();
        }
        return;
    }

    if (cmd === 'n' || cmd === 'no' || cmd === 'back') {
        if (index > 0) {
            clear();
            const prevIndex = index - 1;
            setIndex(prevIndex);
            showSection(prevIndex);
            focus();
        }
        return;
    }

    if (cmd === 'start' || cmd === 'home') {
        if (index > 0) {
            clear();
            setIndex(0);
            showSection(0);
            focus();
        }
    }

    if (cmd === 'end') {
        clear();
        setIndex(6);
        showSection(6);
        focus();
    }

    if (/^[0-6]$/.test(cmd)) {
        const num = Number(cmd);
        clear();
        setIndex(num);
        showSection(num);
        focus();
    }

        return; 
    };

    return { index, printerConfig, onCommand };
};