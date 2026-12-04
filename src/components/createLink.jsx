import { linkSchema } from "@/lib/schema"
import { useState } from "react"

const CreateLink = () => {

  const [url, setUrl] = useState("")
  const [isDynamic, setIsDynamic] = useState(false)
  const [isPrivate, setIsPrivate] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const linkDate = {
      originalUrl: url,
      isDynamic,
      isPrivate
    }

    const result = linkSchema.safeParse(linkDate)

    if (!result.success) {
      console.log(result.error)
      return
    }

    console.log(result.data)

  }

  return (
    <div>

      <div>
        <label htmlFor="url">Enter the URl</label>
        <input type="url" name="url" placeholder="Enter the Url here" onChange={e => setUrl(e.target.value)} required />
      </div>

      <div>
        <label>
          <input
            type="radio"
            name="isDynamic"
            value="false"
            checked={isDynamic === false}
            onChange={() => setIsDynamic(false)}
          />
          Statice
        </label>

        <label>
          <input
            type="radio"
            name="isDynamic"
            value="true"
            checked={isDynamic === true}
            onChange={() => setIsDynamic(true)}
          />
          Dynamics
        </label>
      </div>

      <div>
        <label>
          <input
            type="radio"
            name="isPrivate"
            value="false"
            checked={isPrivate === false}
            onChange={() => setIsPrivate(false)}
          />
          Public
        </label>

        <label>
          <input
            type="radio"
            name="isPrivate"
            value="true"
            checked={isPrivate === true}
            onChange={() => setIsPrivate(true)}
          />
          Private
        </label>
      </div>

      <div hidden={!isPrivate}>
        <label htmlFor="password">
          Enter the password
        </label>
        <input type="text" name="password" required={!isPrivate} />
      </div>

      <button onClick={handleSubmit}>Create Link</button>

    </div>
  )
}

export default CreateLink