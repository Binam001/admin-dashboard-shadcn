import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const UsersPage = () => {
  return (
    <div>
      <h1>UsersPage</h1>
      <Button variant="outline">
        <Link href={'/users/thunderhunt'}>
          User: ThunderHunt
        </Link>
      </Button>
    </div>
  )
}

export default UsersPage