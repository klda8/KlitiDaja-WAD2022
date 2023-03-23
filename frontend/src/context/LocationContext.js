import { createContext, useReducer } from "react";

export const LocationContext = createContext()

export const locationsReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOCATIONS':
            return {
                locations: action.payload
            }
        case 'DELETE_LOCATION':
            return {
                locations: state.locations.filter((loc) => loc._id !== action.payload._id)
            }
        case 'UPDATE_LOCATION':
            return {
                locations: state.locations.map(loc => {
                    if (loc._id === action.payload._id) {
                        return action.payload;
                    } else {
                        return loc;
                    }
                })
            }
        default:
            return state
    }
}

export const LocationContextProvider = ({ children }) => {

    const [state, dispatch] = useReducer(locationsReducer, {
        locations: null
    })

    return (
        <LocationContext.Provider value={{ ...state, dispatch }}>
            {children}
        </LocationContext.Provider>
    )
}