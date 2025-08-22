import React from "react";

const Cell = React.memo(function Cell({ state, i, handleClick, border, cellSize }) {
    return <div style={{ width: cellSize + "px" }} onClick={() => handleClick(i)} className={"cell" + (state ? " alive" : "") + (border ? "" : " border-none")}></div>;
});

export default Cell;
