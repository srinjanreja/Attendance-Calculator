export const add = async (name, target) => {
    try {
        // target = parseInt(target, 10);
        const res = await axios({
            method: 'POST',
            url: 'http://127.0.0.1:5000/api/subjects',
            data: { name, target }
        })
        if(res.data.status === 'success'){
            location.reload();
        }
    } catch (error) {
        
    }
}