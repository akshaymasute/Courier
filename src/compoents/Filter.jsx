import React from "react";
import { Grid, TextField, Button, MenuItem, Box } from "@mui/material";


const Filter = () => {
     return (
          <div className="filter">
          <Grid container m={2} spacing={2} justifyContent="space-between" alignItems="center" mb={2}>
               {/*  Search Courier */}
               <Grid size={2.9} sx={{backgroundColor:"white"}} item>
                    <TextField
                         fullWidth
                         size="small"
                         placeholder="Search Courier"
                         variant="outlined"
                    />
               </Grid>

               {/*  Dropdown: Couriers */}
               <Grid size={5.9} display="flex" container justifyContent="flex-start">
                    <Grid item size={4} sx={{backgroundColor:"white"}} >
                         <TextField
                              select
                              fullWidth
                              size="small"
                              defaultValue="All"
                              variant="outlined"
                         >
                              <MenuItem value="All">All Couriers</MenuItem>
                              <MenuItem value="Active">Active</MenuItem>
                              <MenuItem value="Inactive">Inactive</MenuItem>
                         </TextField>
                    </Grid>

                    {/*  More Filters Button */}

                    <Grid item size={3} sx={{backgroundColor:"white"}}>
                         <Button
                              variant="outlined"
                              fullWidth
                              sx={{ height: "40px" }}
                         >
                              More Filters
                         </Button>
                    </Grid>
               </Grid>

               {/*  Sort Dropdown */}
               <Grid item size={2.9}sx={{backgroundColor:"white"}}>
                    <TextField
                         select
                         fullWidth
                         size="small"
                         defaultValue="Alphabetical"
                         variant="outlined"
                    >
                         <MenuItem value="Alphabetical">Sort: Alphabetical</MenuItem>
                         <MenuItem value="Status">Sort: Status</MenuItem>
                         <MenuItem value="Region">Sort: Region</MenuItem>
                    </TextField>
               </Grid>
          </Grid>
          </div>
     );
};

export default Filter;