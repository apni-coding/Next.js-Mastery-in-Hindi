import React from 'react'
import ClientWrapper from '../components/ClientWrapper'
import UserDetails from './UserDetails'

export default function UserPage() {
  return (
    <div>
      <ClientWrapper>
        <UserDetails userDetails={{name:"vivek"}}/>
      </ClientWrapper>
    </div>
  )
}
