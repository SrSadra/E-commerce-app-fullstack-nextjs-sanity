import { Card, Skeleton } from '@mui/material'
import React from 'react'

const AddressLoadingSkleton = () => {
  return (
    <Card sx={{padding: 2}}>
          <Skeleton variant="text" sx={{ marginBottom: 2, height: 40, borderRadius: 3 }} />
          <Skeleton variant="rectangular" sx={{height: 200, borderRadius: 5}} />
    </Card>
  )
}

export default AddressLoadingSkleton
