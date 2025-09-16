import React from 'react'
import { Box, TextField, Button, MenuItem, Paper, Grid, Typography, Card, CardContent } from '@mui/material';

import MapIcon from '@mui/icons-material/Map';
import { blue, green, orange, yellow } from '@mui/material/colors';
import WhereToVoteIcon from '@mui/icons-material/WhereToVote';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const stats = [
     { id: 1, label: "Pincode Serviceable", value: 118489, logo: <MapIcon sx={{ color: orange[500], fontSize: 40 }} /> },
     { id: 2, label: "Pincode Active for Pickup", value: 110323, logo: <WhereToVoteIcon sx={{ color: yellow[500], fontSize: 40 }} /> },
     { id: 3, label: "RTO Pincodes", value: 5363, logo: <LocationPinIcon sx={{ color: blue[500], fontSize: 40 }} /> },
     { id: 4, label: "Out of Delivery Pincode", value: 1313, logo: <LocalShippingIcon sx={{ color: green[500], fontSize: 40 }} /> },
];


const Head = () => {
     return (
          <div className='head'>
               <Box ml={4}>
                    {/* Header */}
                    <Typography variant="h5" gutterBottom>
                         <b>Courier Selection</b>
                    </Typography>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                         <p>Activate or deactivate couriers as per business preferences. Inactive couriers will be excluded from single or bulk shipping options.</p>
                    </Typography>
               </Box>

               {/* Stats Row */}
               <Box>
                    <Grid container justifyContent="space-around" alignItems="center"  >
                         {stats.map((stat) => (
                              <Grid key={stat.id} item xs={12}>
                                   <Card sx={{ width: '20vw', display: "flex", textAlign: "center", m: 1, p: 2 }}>
                                        <Box display="flex" justifyContent="center" alignItems="center" mb={1}>
                                             {stat.logo}
                                        </Box>
                                        <CardContent sx={{ pt: 0, pb: 0, flexGrow: 1 }}>
                                             <Box textAlign="start">
                                                  <Typography variant="body2" color="text.secondary">
                                                       {stat.label}
                                                  </Typography>
                                                  <Typography variant="h5" fontWeight="bold" sx={{ color: stat.color }}>
                                                       {stat.value}
                                                  </Typography>
                                             </Box>
                                        </CardContent>
                                   </Card>
                              </Grid>
                         ))}
                    </Grid>
               </Box>

          </div>
     )
}

export default Head
