export const updatePresent = async (id, present, totalClasses, percentage, canSkip, need) => {
    try {
        present += 1;
        totalClasses += 1;
        const res = await axios({
            method: 'PATCH',
            url: `http://127.0.0.1:5000/api/subjects/${id}`,
            data: {id, present, totalClasses, percentage, canSkip, need}
        })
        if(res.data.status === 'success'){
            window.setTimeout(() => {
                location.reload()
            }, 1000)
        }
    } catch (error) {
        
    }
}

export const updateAbsent = async (id, absent, totalClasses, percentage, canSkip, need) => {
    try {
        const res = await axios({
            method: 'PATCH',
            url: `http://127.0.0.1:5000/api/subjects/${id}`,
            data: {id, absent, totalClasses, percentage, canSkip, need}
        })
        if(res.data.status === 'success'){
            window.setTimeout(() => {
                location.reload()
            }, 1000)
        }
    } catch (error) {
        
    }
}

export const deleteSubject = async (id) => {
    try {
        console.log("Into the delete functin")
        const res = await axios({
            method: 'DELETE',
            url: `http://127.0.0.1:5000/api/subjects/${id}`,
            data: {}
        })
        if(res.data.status === 'success'){
            window.location.reload()
        }
    } catch (error) {
        
    }
}