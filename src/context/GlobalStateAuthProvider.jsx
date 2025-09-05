import React, { useMemo, useState } from "react";
import GlobalStateAuthContext from "./GlobalStateAuthContext";

const GlobalStateAuthProvider = ({ children }) => {
    const [globalState, setGlobalState] = useState(false);

    const contextValue = useMemo(() => ({globalState, setGlobalState}), [globalState]);

    return (
        <GlobalStateAuthContext.Provider value={contextValue}>
            {children}
        </GlobalStateAuthContext.Provider>
    )
}

export default GlobalStateAuthProvider;