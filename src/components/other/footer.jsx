import { Button } from "@mui/material"
import { GitHubIcon, InstagramIcon, LinkedinIcon, ThreadIcon, XIcon } from "./icons"

const AppFooter = () => {
  return (
    <>
      <div className="w-screen px-10 py-3 bg-my-background text-my-primary2 flex items-center justify-between">

        <div className="w-1/6 flex flex-col gap-4">
          <a href="https://hoplink.netlify.app" className="flex justify-center items-center text-3xl text-my-primary1 font-bold gap-2">
            <img src="/src/assets/HopLink-logo.png" alt="Logo" className="h-15" /> HopLink
          </a>
          <p className="text-lg text-my-silver-dark">Short links. More control. Create, manage, and track your links with ease. Everything you need in one place.</p>
        </div>

        <div className="flex flex-col items-center gap-5">

          <span className="text-2xl font-semibold text-my-primary1 underline underline-offset-8">Follow Dev on</span>

          <div className="gap-5 items-center flex">
            <a href="https://github.com/Itx-AliHassan" target="_blank"><GitHubIcon /></a>

            <a href="https://linkedin/in/itx-alihassanbs" target="_blank"><LinkedinIcon /></a>

            <a href="https://x.com/itx_AliHassanbs" target="_blank"><XIcon /></a>

            <a href="https://instagram.com/itx.alihassanbs" target="_blank"><InstagramIcon /></a>

            <a href="https://threads.com/@itx.alihassanbs" target="_blank"><ThreadIcon /></a>
          </div>
        </div>

        <div>
          <Button variant="contained" color="primary" size="large">
            Contact Dev
          </Button>
        </div>

      </div>
    </>
  )
}

export default AppFooter