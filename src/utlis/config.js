// const config = {

//     baseurl: "http://127.0.0.1:8000/",
//     imgurl: "http://127.0.0.1:8000",
    
// }

// export default config;

const API_URL = import.meta.env.VITE_API_URL;

const config = {
    baseurl: `${API_URL}/`,
    imgurl: API_URL,
};

export default config;