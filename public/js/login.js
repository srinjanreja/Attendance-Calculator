// import axios from "axios"

export const login = async (email, password) => {
    console.log("Into the login function")
    console.log(email, password)

    try {
        const res = await axios({
            method: 'POST',
            url: 'http://127.0.0.1:5000/api/user/login',
            data: { email, password }
        })

        if (res.data.status === 'success') {
            window.alert('Login Successfull')
            window.setInterval(() => {
                location.assign('/')
            }, 1000)
        }

    } catch (error) {

    }
}

export const signin = async (name, email, password, passwordConfirm) => {
    console.log("Into the sign in function 2")
    console.log(name, email, password, passwordConfirm)

    try {
        const res = await axios({
            method: 'POST',
            url: 'http://127.0.0.1:5000/api/user/signIn',
            data: { name, email, password, passwordConfirm }
        })
        if (res.data.status === 'success') {
            window.alert('Sign IN Successfull')
            window.setInterval(() => {
                location.assign('/')
            }, 1000)
        }
    } catch (error) {

    }
}

export const signout = async () => {
    console.log("Into the signout function ")

    try {
        const res = await axios({
            method: 'GET',
            url: 'http://127.0.0.1:5000/api/user/signOut',
            data: {}
        })
        if(res.data.status === 'success'){
            window.alert('Sign Out successfull');
            window.setInterval(() => {
                location.assign('/')
            }, 1000)
        }
    } catch (error) {
        
    }
}