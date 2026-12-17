import "./App.css";
import { useState } from "react";

function App() {
    const [isEntered, setIsEntered] = useState(false);
    return (
        <div>
            {isEntered ? (
                <h1>카페 내부</h1>
            ) : (
                <div>
                    <h1>오늘의 음료</h1>
                    <button>들어가기</button>
                </div>
            )}
        </div>
    );
}

export default App;
