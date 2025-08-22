import React, { useState, useRef, useEffect } from "react";

import Cell from "./components/Cell.jsx";

export default function App() {
    const [config, setConfig] = useState({ width: 40, height: 20, cellSize: 25, delay: 200, border: true, iterations: true });
    const [board, setBoard] = useState(createBoard);
    const [isRunning, setIsRunning] = useState(false);
    const iterations = useRef(0);

    useEffect(() => {
        if (isRunning) {
            const delay = config.delay;
            const interval = setInterval(step, delay);
            return () => clearInterval(interval);
        }
    }, [isRunning]);

    function createBoard(width = config.width, height = config.height) {
        return Array(width * height).fill(false);
    }

    function handleClick(i) {
        if (isRunning) return;
        setBoard((prevBoard) => {
            const newBoard = [...prevBoard];
            newBoard[i] = !newBoard[i];
            return newBoard;
        });
    }

    function step() {
        const width = config.width;

        iterations.current = iterations.current + 1;

        setBoard((prevBoard) => {
            const nextBoard = prevBoard.map((e, i, a) => {
                const neighbors = [a[i - width - 1], a[i - width], a[i - width + 1], a[i - 1], a[i + 1], a[i + width - 1], a[i + width], a[i + width + 1]];
                const nAliveLength = neighbors.filter((e) => e === true).length;
                const currState = e;

                if (currState === true && (nAliveLength === 2 || nAliveLength === 3)) return true;
                if (currState === true && nAliveLength <= 1) return false;
                if (currState === true && nAliveLength >= 4) return false;
                if (currState === false && nAliveLength === 3) return true;

                return false;
            });

            return nextBoard;
        });
    }

    function run() {
        if (isRunning) return;
        setIsRunning(true);
    }

    function stop() {
        setIsRunning(false);
    }

    function reset() {
        setBoard(createBoard());
        iterations.current = 0;
    }

    function changeDelay(e) {
        const delay = +e.target.value || config.delay;
        setConfig((prevConfig) => ({ ...prevConfig, delay }));
    }

    function changeSize(e) {
        const cellSize = +e.target.value || config.cellSize;
        setConfig((prevConfig) => ({ ...prevConfig, cellSize }));
    }

    function changeWidth(e) {
        const width = +e.target.value || config.width;
        setConfig((prevConfig) => ({ ...prevConfig, width }));
        setBoard(createBoard(width, config.height));
        iterations.current = 0;
    }

    function changeHeight(e) {
        const height = +e.target.value || config.height;
        setConfig((prevConfig) => ({ ...prevConfig, height }));
        setBoard(createBoard(config.width, height));
        iterations.current = 0;
    }

    return (
        <>
            <header>
                <h1 className="title">Game of Life</h1>
                {config.iterations ? <h2 className="iterations">Iterations: {iterations.current}</h2> : null}
            </header>
            <nav className="settings">
                <div>
                    <button onClick={step} disabled={isRunning}>
                        Step
                    </button>
                    <button onClick={run} disabled={isRunning}>
                        Run
                    </button>
                    <button onClick={stop} disabled={!isRunning}>
                        Stop
                    </button>
                    <button onClick={reset} disabled={isRunning}>
                        Reset
                    </button>
                </div>
                <div>
                    <fieldset>
                        <label htmlFor="width">Width</label>
                        <input type="number" id="width" onChange={(e) => changeWidth(e)} value={config.width} disabled={iterations.current !== 0} />
                    </fieldset>
                    <fieldset>
                        <label htmlFor="height">Height</label>
                        <input type="number" id="height" onChange={(e) => changeHeight(e)} value={config.height} disabled={iterations.current !== 0} />
                    </fieldset>
                    <fieldset>
                        <label htmlFor="size">Size</label>
                        <input type="number" id="size" onChange={(e) => changeSize(e)} value={config.cellSize} disabled={isRunning} />
                    </fieldset>
                    <fieldset>
                        <label htmlFor="interval">Interval (ms)</label>
                        <input type="number" id="interval" onChange={(e) => changeDelay(e)} value={config.delay} disabled={isRunning} />
                    </fieldset>
                    <fieldset>
                        <label htmlFor="border">border</label>
                        <input
                            type="checkbox"
                            id="border"
                            checked={config.border}
                            onChange={() =>
                                setConfig((prev) => {
                                    return { ...prev, border: !prev.border };
                                })
                            }
                        />
                    </fieldset>
                    <fieldset>
                        <label htmlFor="iterations">iterations</label>
                        <input
                            type="checkbox"
                            id="iterations"
                            checked={config.iterations}
                            onChange={() =>
                                setConfig((prev) => {
                                    return { ...prev, iterations: !prev.iterations };
                                })
                            }
                        />
                    </fieldset>
                </div>
            </nav>
            <main className="board" style={{ gridTemplateColumns: `repeat(${config.width}, ${config.cellSize}px)` }}>
                {board.map((e, i) => (
                    <Cell key={i} state={e} handleClick={handleClick} i={i} border={config.border} cellSize={config.cellSize} />
                ))}
            </main>
        </>
    );
}
