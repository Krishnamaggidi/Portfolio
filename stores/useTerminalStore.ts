import { create } from 'zustand';

interface TerminalState {
  isOpen: boolean;
  isTyping: boolean;
  history: string[];
  currentInput: string;
  output: { type: 'input' | 'output' | 'error' | 'success'; content: string }[];
  commandHistoryIndex: number;
  cursorBlink: boolean;
}

interface TerminalActions {
  toggleTerminal: () => void;
  openTerminal: () => void;
  closeTerminal: () => void;
  addOutput: (content: string, type?: 'output' | 'error' | 'success') => void;
  setInput: (input: string) => void;
  addToHistory: (command: string) => void;
  executeCommand: (command: string) => Promise<void>;
  clearTerminal: () => void;
  nextCommandInHistory: () => void;
  prevCommandInHistory: () => void;
  setTyping: (isTyping: boolean) => void;
}

export const useTerminalStore = create<TerminalState & TerminalActions>((set, get) => ({
  isOpen: false,
  isTyping: false,
  history: ['krishna@cloud:~$ help', 'krishna@cloud:~$ about'],
  currentInput: '',
  output: [
    { type: 'output', content: 'Welcome to Krishna\'s Cloud SOC Portfolio Terminal' },
    { type: 'output', content: 'Type "help" to see available commands.' },
    { type: 'output', content: '' },
  ],
  commandHistoryIndex: -1,
  cursorBlink: true,

  toggleTerminal: () => set((state) => ({ isOpen: !state.isOpen })),
  openTerminal: () => set({ isOpen: true }),
  closeTerminal: () => set({ isOpen: false }),
  addOutput: (content, type = 'output') =>
    set((state) => ({
      output: [...state.output, { type, content }],
    })),
  setInput: (input) => set({ currentInput: input }),
  addToHistory: (command) =>
    set((state) => ({
      history: [...state.history, `krishna@cloud:~$ ${command}`],
      commandHistoryIndex: state.history.length,
    })),
  clearTerminal: () =>
    set({
      output: [],
      history: [],
    }),
  nextCommandInHistory: () =>
    set((state) => ({
      commandHistoryIndex: Math.min(
        state.commandHistoryIndex + 1,
        state.history.length - 1
      ),
      currentInput:
        state.commandHistoryIndex >= 0 && state.commandHistoryIndex < state.history.length
          ? state.history[state.commandHistoryIndex].replace('krishna@cloud:~$ ', '')
          : '',
    })),
  prevCommandInHistory: () =>
    set((state) => ({
      commandHistoryIndex: Math.max(state.commandHistoryIndex - 1, -1),
      currentInput: '',
    })),
  setTyping: (isTyping) => set({ isTyping }),

  executeCommand: async (command) => {
    const { addOutput, addToHistory, clearTerminal, setTyping } = get();
    addToHistory(command);
    setTyping(true);

    const cmd = command.trim().toLowerCase();
    await new Promise((resolve) => setTimeout(resolve, 300));

    switch (cmd) {
      case 'clear':
        clearTerminal();
        break;
      case 'help':
        addOutput('Available commands: help, about, skills, experience, projects, contact, resume, architecture, pipeline, security, github, whoami, history, clear, sudo hire krishna, fortune, neofetch');
        break;
      case 'whoami':
        addOutput('krishna — DevSecOps Engineer · Cloud Engineer · Cloud Security Enthusiast');
        break;
      case 'sudo hire krishna':
        addOutput('Access granted! Krishna is ready to join your team. 🚀', 'success');
        break;
      default:
        addOutput(`command not found: ${cmd} — type "help" for a list of commands`, 'error');
    }

    setTyping(false);
  },
}));