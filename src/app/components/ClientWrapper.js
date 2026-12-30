'use client'
import React, { useState } from 'react'

export default function ClientWrapper({ children }) {
    const [showContent, setShowContent] = useState(true)
    return (
        <div>
            <button onClick={() => setShowContent(!showContent)}>
                {
                    showContent ? "Hide Cotent" : "Show Content"
                }
            </button>
            {
                showContent && (<div>{children}</div>)
            }
        </div>
    )
}
