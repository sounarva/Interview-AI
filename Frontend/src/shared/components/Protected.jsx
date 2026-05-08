import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'
import Loader from './Loader/Loader'
import Navbar from './Navbar/Navbar'

const Protected = ({ children }) => {
    const { user, loading } = useSelector(state => state.auth)

    if (loading) {
        return <Loader />
    }

    if (!user) {
        return <Navigate to="/login" />
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {children}
            </div>
        </div>
    )
}

export default Protected