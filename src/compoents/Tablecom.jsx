import React from 'react'
import { toggleStatus } from "./couriersSlice";
import { useSelector, useDispatch } from "react-redux";
import { Table, TableHead, TableRow, Paper, Chip, Typography, Box, Switch, TableBody, TableCell, TableContainer } from '@mui/material';

const Tablecom = () => {
     const couriers = useSelector((state) => state.couriers);
     const dispatch = useDispatch();

     return (
          <>        
               <TableContainer component={Paper} >
                    <Table sx={{ borderRadius: 3, p: 3 }} stickyHeader aria-label="sticky table">
                         <TableHead>
                              <TableRow>
                                   <TableCell><b>Courier Selection</b></TableCell>
                                   <TableCell align="center"><b>Region</b></TableCell>
                                   <TableCell align="center"><b>Status</b></TableCell>
                                   <TableCell align="center"><b>Action</b></TableCell>
                              </TableRow>
                         </TableHead>
                         <TableBody>
                              {couriers.map((courierTable) => (
                                   <TableRow
                                        key={courierTable.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                   >
                                        <TableCell component="th" scope="row">
                                             <Box display="flex" alignItems="center">
                                                  <img
                                                       src={courierTable.logo}
                                                       alt={`${courierTable.name} logo`}
                                                       width={50}
                                                       height={50}
                                                       style={{ marginRight: 12, borderRadius: 8, objectFit: "contain" }}
                                                  />
                                                  <Box>
                                                       <Typography variant="subtitle1" fontWeight="bold">
                                                            {courierTable.name}
                                                       </Typography>
                                                       <Typography variant="body2" color="text.secondary">
                                                            {courierTable.type}
                                                       </Typography>
                                                  </Box>
                                             </Box>
                                        </TableCell>

                                        <TableCell align="center">{courierTable.region}</TableCell>
                                        <TableCell align="center"><Chip
                                             label={courierTable.status}
                                             color={courierTable.status === "ACTIVE" ? "success" : "warning"}
                                             size="small" />
                                             <Typography variant="caption" display="block">
                                                  On {courierTable.date}
                                             </Typography>
                                        </TableCell>
                                        <TableCell align="center">
                                             <Switch
                                                  checked={courierTable.status === "ACTIVE"}
                                                  onChange={() => dispatch(toggleStatus(courierTable.id))}
                                                  color="primary"
                                             />
                                             &nbsp;|
                                             &nbsp;&nbsp;<a href=""><b>View details</b></a>
                                        </TableCell>

                                   </TableRow>
                              ))}
                         </TableBody>
                    </Table>
               </TableContainer>

          </>
     )
}

export default Tablecom
