import LocationForm from '../components/LocationForm'

import { useState } from "react"
import HeaderAdd from '../components/HeaderAdd';
import { Link } from "react-router-dom"

const Add = () => {

    return (
        <div>
            <HeaderAdd />
            <LocationForm />
        </div>
    )
}

export default Add