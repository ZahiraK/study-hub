# StudyHub Manager - React Hooks Documentation

## Introduction
This documentation covers all React Hooks used in the StudyHub Manager project, explaining their purpose, mechanism, and use cases.

---

## Table of Contents
1. [useState](#usestate)
2. [useEffect](#useeffect)
3. [useRef](#useref)
4. [useContext](#usecontext)
5. [useReducer](#usereducer)
6. [useMemo](#usememo)
7. [useCallback](#usecallback)

---

## useState

### Definition
`useState` is a React Hook that lets you add state to functional components.

### How It Works
- **Mechanism**: `useState` returns an array with two elements:
  1. The current state value
  2. A function to update that state
- React preserves this state between re-renders
- When the setter function is called, React re-renders the component with the new state

### Typical Use Case
- Managing form inputs
- Toggle states (show/hide)
- Simple component state management

### Example
```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```


---

## useEffect

### Definition
`useEffect` lets you perform side effects in function components.

### How It Works
- **Mechanism**: Takes two arguments:
  1. A function containing the side effect logic
  2. An optional dependency array
- Runs after the component renders
- Can clean up effects using a return function

### Typical Use Case
- Fetching data from an API
- Subscribing to events
- Manipulating the DOM
- Setting up timers
- Persisting data to localStorage

### Example
```jsx
import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Side effect: fetch data
    fetch('/api/data')
      .then(response => response.json())
      .then(setData);
    
    // Cleanup function (optional)
    return () => {
      console.log('Component will unmount');
    };
  }, []); // Empty dependency array = runs once on mount
  
  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;
}
```


--- 

## useRef

### Definition
`useRef` returns a mutable ref object whose `.current` property is initialized to the passed argument.

### How It Works
- **Mechanism**: Creates a persistent reference that doesn't trigger re-renders when changed
- The `.current` property can hold any value
- Changes to `.current` don't cause re-renders

### Typical Use Case
- Accessing DOM elements directly
- Storing previous values
- Keeping mutable variables without causing re-renders
- Managing focus, text selection, or media playback

### Example
```jsx
import { useRef, useEffect } from 'react';

function FocusInput() {
  const inputRef = useRef(null);
  
  useEffect(() => {
    // Focus the input element on component mount
    inputRef.current.focus();
  }, []);
  
  return <input ref={inputRef} type="text" />;
}
```

---

## useContext

### Definition
`useContext` lets you subscribe to React context without introducing nesting.

### How It Works
- **Mechanism**: Accepts a context object and returns the current context value
- Re-renders when the context value changes
- Alternative to prop drilling

### Typical Use Case
- Theme management (light/dark mode)
- User authentication state
- Language preferences
- Global application settings

### Example
```jsx
import { createContext, useContext, useState } from 'react';

// Create context
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  // Use context
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      style={{
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff'
      }}
    >
      Toggle Theme
    </button>
  );
}

```

--- 


## useReducer

### Definition
`useReducer` is an alternative to `useState` for managing complex state logic.

### How It Works
- **Mechanism**: Takes a reducer function and initial state, returns:
  1. Current state
  2. Dispatch function to trigger actions
- Follows the same pattern as Redux reducers
- Better for state that involves multiple sub-values or complex logic

### Typical Use Case
- Complex form state
- Multi-step workflows
- State machines
- Todo list management (like in StudyHub)

### Example
```jsx
import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>
        +
      </button>
      <button onClick={() => dispatch({ type: 'decrement' })}>
        -
      </button>
    </div>
  );
}


```

--- 

## useMemo

### Definition
`useMemo` returns a memoized value, recomputing only when dependencies change.

### How It Works
- **Mechanism**: Caches the result of a function
- Only re-computes when dependencies in the array change
- Optimizes performance by avoiding expensive calculations on every render

### Typical Use Case
- Expensive calculations
- Filtering/sorting large arrays
- Complex object transformations
- Preventing unnecessary re-renders in child components

### Example
```jsx
import { useMemo, useState } from 'react';

function ExpensiveComponent({ items, filter }) {
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => item.includes(filter));
  }, [items, filter]); // Only re-filter when items or filter changes
  
  return (
    <ul>
      {filteredItems.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}


```

---

## useCallback

### Definition
`useCallback` returns a memoized callback function.

### How It Works
- **Mechanism**: Caches a function instance
- Returns the same function reference unless dependencies change
- Useful when passing callbacks to optimized child components

### Typical Use Case
- Passing stable callbacks to child components wrapped in `React.memo`
- Event handlers with dependencies
- Preventing unnecessary re-renders in child components

### Example
```jsx
import { useState, useCallback } from 'react';
import ChildComponent from './ChildComponent';

function ParentComponent() {
  const [count, setCount] = useState(0);
  
  // This function will have the same reference unless count changes
  const handleClick = useCallback(() => {
    console.log('Count is:', count);
  }, [count]); // Dependency array
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment: {count}
      </button>
      <ChildComponent onClick={handleClick} />
    </div>
  );
}
```

---


## Additional Optimization: React.memo

While not a Hook, `React.memo` is often used alongside these Hooks:

### Definition
`React.memo` is a higher-order component that memoizes a functional component.

### How It Works
- **Mechanism**: Prevents re-renders if props haven't changed
- Only re-renders when props change (shallow comparison by default)
- Can accept a custom comparison function

### Example
```jsx
import { memo } from 'react';

const ExpensiveChild = memo(function ExpensiveChild({ data }) {
  console.log('Child rendering...');
  return <div>{data}</div>;
});

// Will only re-render when data prop changes
```

---


## Summary Table

| Hook | Purpose | Triggers Re-render |
|------|---------|-------------------|
| `useState` | Manage local state | When setter is called |
| `useEffect` | Perform side effects | After render, based on dependencies |
| `useRef` | Store mutable references | Never |
| `useContext` | Access context values | When context value changes |
| `useReducer` | Manage complex state | When dispatch is called |
| `useMemo` | Memoize values | When dependencies change |
| `useCallback` | Memoize functions | When dependencies change |

---

## Best Practices for StudyHub Manager

1. **useState**: Use for simple form inputs and toggle states
2. **useReducer**: Implement for task management (CRUD operations)
3. **useEffect**: Persist tasks to localStorage and handle authentication
4. **useContext**: Manage theme (light/dark mode) globally
5. **useMemo**: Optimize filtering and searching of tasks
6. **useCallback**: Stabilize callback functions passed to memoized components
7. **useRef**: Manage focus in TaskForm and store previous values

This documentation serves as both a learning resource and a reference for implementing the StudyHub Manager application.
