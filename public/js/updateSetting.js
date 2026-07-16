export const updateSetting = async(data, type) => {
    try {
        console.log("into function")
        const url = type === 'Password' ? 
            'http://127.0.0.1:5000/api/user/updatePassword' :
            'http://127.0.0.1:5000/api/user/updateMe' ;
            console.log(url)
        const res = await axios({
            method: 'PATCH',
            url: url,
            data: data
        })
        console.log("Hello")
        if(res.data.status === 'success'){
            window.alert(`${type} is updated`)
            setInterval(() => {
                location.reload('/me')
            }, 1000)
        }
    } catch (error) {
        
    }
}