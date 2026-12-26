import api from "@/components/api/api";

/**
 * This function does not required any data
 * It will return data in the form of obj 
 */

async function registerUser({ token }) {
    try {
        const res = await api.post('user/register-user', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        console.log(res)
        return res
    } catch (error) {
        console.log('error', error)
        return error.message
    }
}

async function getUserProfile({ token }) {
    try {
        const res = await api.get('user/user-profile', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        console.log(res)
        return res
    } catch (error) {
        console.log('error', error)
        return error.message
    }
}

/**
 * This function required 3 thing and return an res as obj
 * @param {string} firstName 
 * @param {string} lastName 
 * @param {string} email 
 */

async function updateUser({ firstName, lastName, email, token }) {
    try {
        const res = await api.put('/user/update-user', { firstName, lastName, email }, {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        console.log(res);
        return res
    } catch (error) {
        console.log(error)
        return error.message
    }
}

async function deleteUser({ token }) {
    try {
        const res = await api.delete('/user/delete-user', {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        console.log(res)
        return res
    } catch (error) {
        return error.message
    }
}

export { deleteUser, getUserProfile, registerUser, updateUser, }