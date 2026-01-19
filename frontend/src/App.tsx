import React, { useState } from "react";
import { TimeEntryForm } from "./components/TimeEntryForm";
import { EntryHistory } from "./components/EntryHistory";

function App() {
    const [refresh, setRefresh] = useState(0);

    return (
        <div>
            <h1 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl text-center my-8">
                Mini Time Tracker
            </h1>

            <TimeEntryForm onSaved={() => setRefresh(prev => prev + 1)} />
            <EntryHistory key={refresh} />
        </div>
    );
}

export default App;
