import React, { useState, useEffect, useMemo } from 'react';
import {
    Binary,
    ArrowRight,
    Info,
    RotateCcw,
    Plus,
    Minus,
    Lightbulb,
    Cpu,
    Layers
} from 'lucide-react';

const App = () => {
    const [activeTab, setActiveTab] = useState('visualizer');
    const [bits, setBits] = useState(Array(8).fill(0));
    const [additionA, setAdditionA] = useState(Array(8).fill(0));
    const [additionB, setAdditionB] = useState(Array(8).fill(0));
    const [showValues, setShowValues] = useState(true);

    // --- Calculations ---
    const binaryToDecimal = (bitArray) => {
        return bitArray.reduce((acc, bit, idx) => acc + bit * Math.pow(2, bitArray.length - 1 - idx), 0);
    };

    const decimalToBinary = (dec) => {
        return dec.toString(2).padStart(8, '0').split('').map(Number);
    };

    // --- Actions ---
    const toggleBit = (idx) => {
        const newBits = [...bits];
        newBits[idx] = newBits[idx] === 0 ? 1 : 0;
        setBits(newBits);
    };

    const resetBits = () => setBits(Array(8).fill(0));

    const increment = () => {
        const current = binaryToDecimal(bits);
        if (current < 255) setBits(decimalToBinary(current + 1));
    };

    const decrement = () => {
        const current = binaryToDecimal(bits);
        if (current > 0) setBits(decimalToBinary(current - 1));
    };

    // --- Components ---
    const BitBox = ({ val, index, onClick, power, size = "large" }) => (
        <div className="flex flex-col items-center gap-2">
            <button
                onClick={onClick}
                className={`
          ${size === "large" ? "w-16 h-24 text-3xl" : "w-10 h-14 text-xl"} 
          flex items-center justify-center rounded-xl font-mono transition-all duration-300 transform
          ${val === 1
                        ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] scale-105'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-500'}
        `}
            >
                {val}
            </button>
            {showValues && (
                <span className="text-xs font-mono text-slate-400">
                    2<sup>{power}</sup>
                    <div className="text-[10px] opacity-60">({Math.pow(2, power)})</div>
                </span>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                            BINARY FOUNDATIONS
                        </h1>
                        <p className="text-slate-400 mt-2">Interactive guide to the language of transistors.</p>
                    </div>
                    <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
                        <button
                            onClick={() => setActiveTab('visualizer')}
                            className={`px-4 py-2 rounded-md transition ${activeTab === 'visualizer' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
                        >
                            Visualizer
                        </button>
                        <button
                            onClick={() => setActiveTab('theory')}
                            className={`px-4 py-2 rounded-md transition ${activeTab === 'theory' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
                        >
                            Deep Theory
                        </button>
                    </div>
                </header>

                {activeTab === 'visualizer' ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Main Interactive Board */}
                        <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex items-center gap-2 text-blue-400">
                                    <Cpu size={20} />
                                    <h2 className="text-lg font-bold uppercase tracking-wider">8-Bit Register</h2>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={resetBits} className="p-2 hover:bg-slate-800 rounded-full text-slate-400" title="Reset">
                                        <RotateCcw size={18} />
                                    </button>
                                    <button onClick={() => setShowValues(!showValues)} className="p-2 hover:bg-slate-800 rounded-full text-slate-400" title="Toggle Values">
                                        <Info size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
                                {bits.map((bit, i) => (
                                    <BitBox
                                        key={i}
                                        val={bit}
                                        index={i}
                                        power={7 - i}
                                        onClick={() => toggleBit(i)}
                                    />
                                ))}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-800">
                                <div className="bg-slate-800/50 p-6 rounded-2xl flex flex-col items-center">
                                    <span className="text-slate-500 text-xs uppercase mb-2 font-bold tracking-widest">Decimal Equivalent</span>
                                    <div className="text-6xl font-mono font-black text-white">{binaryToDecimal(bits)}</div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl">
                                        <span className="text-sm text-slate-400">Step Control</span>
                                        <div className="flex gap-2">
                                            <button onClick={decrement} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg"><Minus size={16} /></button>
                                            <button onClick={increment} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg"><Plus size={16} /></button>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-blue-900/20 border border-blue-900/30 rounded-xl">
                                        <p className="text-xs text-blue-300 leading-relaxed">
                                            <Lightbulb className="inline mr-2" size={12} />
                                            <strong>Observation:</strong> Notice how the decimal value jumps by powers of 2. The right-most bit is the "Least Significant Bit" (LSB) and the left-most is the "Most Significant Bit" (MSB).
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Binary Addition Section */}
                        <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 md:p-10">
                            <div className="flex items-center gap-2 text-emerald-400 mb-6">
                                <Layers size={20} />
                                <h2 className="text-lg font-bold uppercase tracking-wider">Binary Addition (Logic Gates)</h2>
                            </div>

                            <div className="flex flex-col items-end gap-2 font-mono max-w-xs mx-auto mb-6">
                                <div className="flex gap-1">
                                    {additionA.map((b, i) => (
                                        <button
                                            key={i}
                                            onClick={() => {
                                                const next = [...additionA];
                                                next[i] = next[i] === 0 ? 1 : 0;
                                                setAdditionA(next);
                                            }}
                                            className={`w-6 h-8 text-xs rounded ${b ? 'bg-emerald-600 text-white' : 'bg-slate-800'}`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                    <span className="ml-2 text-slate-500">({binaryToDecimal(additionA)})</span>
                                </div>
                                <div className="flex gap-1 border-b-2 border-slate-700 pb-2">
                                    <span className="mr-2 text-emerald-500">+</span>
                                    {additionB.map((b, i) => (
                                        <button
                                            key={i}
                                            onClick={() => {
                                                const next = [...additionB];
                                                next[i] = next[i] === 0 ? 1 : 0;
                                                setAdditionB(next);
                                            }}
                                            className={`w-6 h-8 text-xs rounded ${b ? 'bg-emerald-600 text-white' : 'bg-slate-800'}`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                    <span className="ml-2 text-slate-500">({binaryToDecimal(additionB)})</span>
                                </div>
                                <div className="flex gap-1 pt-2">
                                    {(() => {
                                        const sum = binaryToDecimal(additionA) + binaryToDecimal(additionB);
                                        const bin = sum.toString(2).padStart(8, '0').slice(-8);
                                        const overflow = sum > 255;
                                        return (
                                            <>
                                                {bin.split('').map((bit, i) => (
                                                    <div key={i} className={`w-6 h-8 text-xs flex items-center justify-center rounded ${bit === '1' ? 'bg-blue-600' : 'bg-slate-900 border border-slate-800'}`}>
                                                        {bit}
                                                    </div>
                                                ))}
                                                <span className={`ml-2 ${overflow ? 'text-red-400 font-bold' : 'text-slate-400'}`}>
                                                    ({sum}){overflow && " ! OVERFLOW"}
                                                </span>
                                            </>
                                        );
                                    })()}
                                </div>
                            </div>
                            <p className="text-center text-sm text-slate-400 italic">
                                In binary: 0+0=0, 0+1=1, 1+1=0 (carry 1), 1+1+1=1 (carry 1).
                            </p>
                        </section>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in zoom-in-95 duration-500">
                        {/* Theory Cards */}
                        <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
                            <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                                <Binary size={20} /> Base 2 vs Base 10
                            </h3>
                            <p className="text-slate-300 leading-relaxed mb-4 text-sm">
                                Humans use <strong>Decimal (Base-10)</strong> because we have 10 fingers. We use positions for 1s, 10s, 100s, etc.
                            </p>
                            <p className="text-slate-300 leading-relaxed text-sm">
                                Computers use <strong>Binary (Base-2)</strong> because electronics are naturally binary: a switch is either <strong>ON (1)</strong> or <strong>OFF (0)</strong>. This reduces errors in signal processing.
                            </p>
                            <div className="mt-6 p-4 bg-slate-950 rounded-xl font-mono text-xs border border-slate-800">
                                <div className="text-emerald-400 mb-2">// Decimal structure</div>
                                <div>123 = (1×10²) + (2×10¹) + (3×10⁰)</div>
                                <div className="text-blue-400 mt-4 mb-2">// Binary structure</div>
                                <div>101 = (1×2²) + (0×2¹) + (1×2⁰) = 5</div>
                            </div>
                        </div>

                        <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
                            <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                                <Layers size={20} /> Data Units
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-4">
                                    <span className="font-mono text-emerald-400">BIT</span>
                                    <span className="text-sm text-slate-400">A single 1 or 0. The smallest unit of data.</span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="font-mono text-emerald-400">NIBBLE</span>
                                    <span className="text-sm text-slate-400">4 bits. Can represent 16 values (0-15).</span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="font-mono text-emerald-400">BYTE</span>
                                    <span className="text-sm text-slate-400">8 bits. Standard unit. Can represent 256 values (0-255).</span>
                                </li>
                                <li className="flex gap-4">
                                    <span className="font-mono text-emerald-400">WORD</span>
                                    <span className="text-sm text-slate-400">Size of data processor handles (32-bit or 64-bit).</span>
                                </li>
                            </ul>
                        </div>

                        <div className="md:col-span-2 bg-gradient-to-br from-blue-900/20 to-emerald-900/20 p-8 rounded-3xl border border-white/5">
                            <h3 className="text-xl font-bold text-white mb-6">How Computers Read Text (ASCII)</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { char: 'A', dec: 65, bin: '01000001' },
                                    { char: 'B', dec: 66, bin: '01000010' },
                                    { char: 'H', dec: 72, bin: '01001000' },
                                    { char: 'i', dec: 105, bin: '01101001' }
                                ].map((item, idx) => (
                                    <div key={idx} className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 text-center">
                                        <div className="text-2xl font-bold text-white mb-1">{item.char}</div>
                                        <div className="text-xs text-slate-500 font-mono mb-2">Dec: {item.dec}</div>
                                        <div className="text-[10px] font-mono text-blue-400">{item.bin}</div>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-6 text-sm text-slate-400 leading-relaxed italic">
                                Everything in your computer—images, videos, songs—is eventually translated into these sequences of 1s and 0s. An image pixel might be 24 bits (8 for Red, 8 for Green, 8 for Blue).
                            </p>
                        </div>
                    </div>
                )}

                <footer className="mt-20 pt-10 border-t border-slate-900 text-center text-slate-600 text-sm">
                    Built to visualize the foundation of computation.
                    <br />
                    $2^0 + 2^1 + 2^2 + 2^3 + 2^4 + 2^5 + 2^6 + 2^7 = 255$
                </footer>
            </div>
        </div>
    );
};

export default App;
