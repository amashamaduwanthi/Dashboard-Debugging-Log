import GreetingWidget from "./components/GreetingWidget.tsx";
import Counter from "./components/Counter.tsx";

export default function App() {
    return (
        <div style={{ padding: 24 }}>
            <h1>Company Dashboard</h1>
            <GreetingWidget />
            <Counter />
        </div>
    );
}
