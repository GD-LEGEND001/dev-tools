# React Debugging with React Developer Tools

## Overview
This project demonstrates how React Developer Tools was used to debug a simple React application with multiple components, state, and props.

## Tools Used
- React
- React Developer Tools (Browser Extension)

## Debugging Steps
1. Created a sample React application with `App`, `UserProfile`, and `Counter` components.
2. Opened React Developer Tools and inspected the component tree.
3. Checked props and state values for each component.
4. Identified a missing `age` prop in the `UserProfile` component.
5. Detected incorrect state update logic in the `Counter` component.
6. Manually corrected the issues in the source code.
7. Re-inspected the components to confirm the fixes.

## Issues Fixed
- Passed the missing `age` prop from `App` to `UserProfile`.
- Corrected the counter logic to increment by 1 instead of 2.

## Result
After debugging, all components received the correct props, state updates worked as expected, and the application functioned correctly.
