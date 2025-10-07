import { useState, createContext } from "react";
import MainContainer from "./components/main_container/main_container";
import { ThemeContext, PageContext, NestedContext } from "./context";
import "./App.css";

function App() {
    const [theme, setTheme] = useState("actors");
    const [pageNumber, setPageNumber] = useState(1);
    const [nested, setNested] = useState(null);

    // to do
    // nested info
    // next, previous, first, last buttons
    // Delete
    // update
    // create
    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <PageContext.Provider value={{ pageNumber, setPageNumber }}>
                <NestedContext.Provider value={{ nested, setNested }}>
                    <MainContainer />
                </NestedContext.Provider>
            </PageContext.Provider>
        </ThemeContext.Provider>
    );
}

export default App;
