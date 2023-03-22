import UpdateForm from '../components/UpdateForm'

import { useState } from "react"
import HeaderAdd from '../components/HeaderAdd';
import { Link } from "react-router-dom"
import HeaderUpdate from '../components/HeaderUpdate';

const Update = () => {

    return (
        <div>
            <HeaderUpdate />
            <UpdateForm />
        </div>
    )
}

export default Update