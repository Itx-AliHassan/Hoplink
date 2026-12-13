import { Show, SignInButton, UserButton, useUser } from "@clerk/react"

const AppAvatar = () => {

    const { user, isSignedIn, isLoaded } = useUser()
    let userName

    if (isSignedIn) {
        userName = user.fullName
    }

    return (
        <>
            <Show when="signed-in">
                <div className="flex justify-center items-center gap-2">
                    <UserButton />{userName}
                </div>
            </Show>
            <Show when="signed-out">
                <SignInButton />
            </Show>

        </>
    )
}

export default AppAvatar