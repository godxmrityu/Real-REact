import { useState, useReducer, useEffect } from 'react';
import Navbar from "./Navbar";
import { UserContext } from "./UserContext";
import { LoginContext } from './LoginContext';
import { ThemeProvider } from './ThemeContext';
import Countdisplay from './Countdisplay';
import { ReducerContext } from './ReducerContext';
import Inputx from './Inputx';
import DisplayCount from './DisplayCount';
import Counter from './Counter';

const initialFormState = {
    email: "",
    password: "",
    name: "",
    age: 0
};

function formReducer(state, action) {
    switch (action.type) {
        case "CHANGE_FIELD":
            return {
                ...state,
                [action.field]: action.value
            };
        case "RESET_FORM":
            return initialFormState;
        default:
            return state;
    }
}

function reducer(state, action) {
    switch (action.type) {
        case "increment": return state + 1;
        case "decrement": return state - 1;
        case "doublevalue": return state * 2;
        case "plus5": return state + 5;
        default: return state;
    }
}

function App() {
    const [lastname] = useState("Dhiman");
    const username = "Aditya";
    const [password] = useState("0011222");
    const [email] = useState("GuptaAditya1200@gmail.com");
    
    const [users, setUser] = useState([]);
    const [skip, setSkip] = useState(0); 
    const limit = 5; 
    
    async function getUsers(currentSkip) {
        try {
            const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${currentSkip}`);
            const data = await response.json();
            setUser(data.users);
        } catch (error) {
            console.error("Failed to fetch users:", error);
        }
    }

    useEffect(() => {
        getUsers(skip);
    }, [skip]);

    function handleNext() {
        setSkip(skip + limit); 
    }

    function handlePrev() {
        if (skip >= limit) {
            setSkip(skip - limit);
        }
    }

    const [count, dispatch] = useReducer(reducer, 0);
    const [formdata, dispatchForm] = useReducer(formReducer, initialFormState);

    function handleChange(e) {
        dispatchForm({
            type: "CHANGE_FIELD",
            field: e.target.name,
            value: e.target.value
        });
    }

    function handlesubmit(e) {
        e.preventDefault();
        console.log("Form Submitted Successfully:", formdata);
        dispatchForm({ type: "RESET_FORM" });
    }
    
    return (
        <ThemeProvider>
            <ReducerContext.Provider value={[count, dispatch]}>
                <LoginContext.Provider value={[email, password]}>
                    <UserContext.Provider value={[username, lastname]}>
                        
                        <div style={{ minHeight: "250px", border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
                            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                                <button 
                                    onClick={handlePrev} 
                                    disabled={skip === 0}
                                    style={{ 
                                        padding: "8px 12px", 
                                        cursor: skip === 0 ? "not-allowed" : "pointer" 
                                    }}
                                >
                                    Previous 5 Users
                                </button>

                                <button 
                                    onClick={handleNext} 
                                    style={{ padding: "8px 12px", cursor: "pointer" }}
                                >
                                    Next 5 Users
                                </button>
                            </div>
                            
                            <h3>Fetched Users (Page {(skip / limit) + 1}):</h3>
                            {users.length === 0 ? <p>Loading users...</p> : (
                                users.map((user) => (
                                    <p key={user.id}>{user.id}. {user.firstName} {user.lastName}</p>
                                ))
                            )}
                        </div>

                        <h1>App component</h1>
                        <h2>{count}</h2>

                        <button onClick={() => dispatch({ type: "increment" })}>increase</button>
                        <button onClick={() => dispatch({ type: "decrement" })}>decrease</button>

                        <Navbar />

                        <div style={{ background: "#eee", padding: "10px", margin: "10px 0" }}>
                            <strong>Live State Debug: </strong> {JSON.stringify(formdata)}
                        </div>

                        <form onSubmit={handlesubmit}>
                            <Inputx 
                                lable="Email"
                                typex="email"
                                name="email"
                                placeholderx="Enter Your Email"
                                valuex={formdata.email}
                                onChangex={handleChange}
                            />

                            <Inputx 
                                lable="Password"
                                typex="password"
                                name="password"
                                placeholderx="Enter Your Password"
                                valuex={formdata.password}
                                onChangex={handleChange}
                            />

                            <Inputx 
                                lable="Name"
                                typex="text"
                                name="name"
                                placeholderx="Enter Your Name"
                                valuex={formdata.name}
                                onChangex={handleChange}
                            />

                            <Inputx 
                                lable="Age"
                                typex="number"
                                name="age"
                                placeholderx="Enter Your Age"
                                valuex={formdata.age}
                                onChangex={handleChange}
                            />

                            <button type="submit">Submit it</button>
                        </form>

                        <Countdisplay />
                        <hr />
                        <DisplayCount/>
                        <Counter/>
                    </UserContext.Provider>
                </LoginContext.Provider>
            </ReducerContext.Provider>
        </ThemeProvider>

         
                         
    );
}

export default App;