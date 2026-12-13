import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"
import { Box } from "@mui/material"
import { useState } from "react"

const Sidebar = () => {

  const style = {
    color: ""
  }

  const [value, setValue] = useState("dashboard")

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }
  return (
    <Box>
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
      >
        <Tab label="DashBoard" value="dashboard" />
        <Tab label="My Links" value="myLinks" />
        <Tab label="Analytics" value="analytics" />
        <Tab label="Setting" value="setting" />
      </Tabs>
    </Box>
  )
}

export default Sidebar