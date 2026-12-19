import "./App.css";
import { useState } from "react";

function App() {
    const [isEntered, setIsEntered] = useState(false);
    function handleEnter() {
        setIsEntered(true);
    }
    function handleExit() {
        setIsEntered(false);
    }
    return (
        <div>
            {isEntered ? (
                <div>
                    <h1>카페 내부</h1>
                    <button onClick={handleExit}>나가기</button>
                </div>
            ) : (
                <div>
                    <h1>오늘의 음료</h1>
                    <button onClick={handleEnter}>들어가기</button>
                </div>
            )}
        </div>
    );
}

export default App;
