import { Box, Tab, Tabs } from "@mui/material"
import { useState } from "react"
import { Link } from "react-router"

const Sidebar = () => {

  const [value, setValue] = useState("dashboard")

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }
  return (
    <Box>
      <Tabs
        orientation="vertical"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
      >
        <Tab label="DashBoard" value="dashboard" LinkComponent={Link} to="/dashboard" />
        <Tab label="My Links" value="myLinks" LinkComponent={Link} to="/dashboard/links" />
        <Tab label="Analytics" value="analytics" LinkComponent={Link} to="/dashboard/analytics" />
        <Tab label="Setting" value="setting" LinkComponent={Link} to="/dashboard/setting" />
      </Tabs>
    </Box>
  )
}

export default Sidebar