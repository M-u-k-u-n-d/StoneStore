export const uploadToCouldinary = async (file)=>{
    const formData = new FormData();
    formData.append('file',file);
    formData.append('upload_preset','Free Public Upload');

    try{
        const url = 'https://api.cloudinary.com/v1_1/djctu5qbr/image/upload';
        const response = await fetch(url,{
            method:'POST',
            body:formData
        })

        if(!response.ok){
            throw new Error('Failed to upload image')
        }

        const data = await response.json();
        return data.secure_url;
    }catch(err){
        console.log(err);
        throw err;
    }
}