
import { useState } from "react";
import ProgressCircle from "../components/ProgressCircle";

declare global {
  interface Window {
    ipcRenderer?: {
      send: (channel: string, ...args: unknown[]) => void;
    };
  }
}



export default function Blocker() {
    // States:
    const [isFocusActive, setIsFocusActive] = useState<boolean>(false);
    const [inputValue, setInputValue] = useState<string>('');
    const [blockedApps, setBlockedApps] = useState<string[]>(['spotify', 'discord']);
    // const [showList, setShowList] = useState<boolean>(false);


    const handleToggleFocus = () => {
        const nextActiveState = !isFocusActive;
        setIsFocusActive(nextActiveState);

        if (nextActiveState) {
            console.log("Frontend sending apps to backend:", blockedApps);
            window.ipcRenderer?.send('start-focus', blockedApps);
        } else {
            console.log("Frontend sending stop signal");
            window.ipcRenderer?.send('stop-focus');
        }
    };

    const handleAddClick = () => {
        if (inputValue.trim() === "") {
            return;
        }

        setBlockedApps([...blockedApps, inputValue]);
        setInputValue("");
    };

    return (
        <div className="flex flex-col items-center p-6 bg-slate-950 text-slate-100 min-h-full">

            <h2 className="text-2xl font-bold mb-6">Application Blocker</h2>

            <div className="flex justify-center items-center py-4 my-2">
                <ProgressCircle progress={25} />
            </div>

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
                <label className="block text-sm font-medium text-slate-400 mb-3">
                    Add Applications to Blocklist
                </label>
                <div className="flex gap-2 w-full">
                    <input 
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="e.g., spotify, discord"
                    className="grow px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                    <button       
                        onClick={handleAddClick}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-medium transition-colors">
                    Add
                    </button>
                </div>
            </div>
            <button
                onClick={handleToggleFocus}
                className={`w-full max-w-md py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-200 transform active:scale-98 ${
                    isFocusActive 
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-950/50' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/50'
                }`}
            >
                {isFocusActive ? 'Stop Focus Session' : 'Start Focus Session'}
            </button>
        
        </div>
  );
}


